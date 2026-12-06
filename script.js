// ====== EDIT THESE ======
const WHATSAPP_NUMBER = "919999999999"; // country code + number, no + or spaces
const PHONE_NUMBER = "+919999999999";

const VEHICLES = [
  { name: "Sedan (Etios / Dzire)", seats: "4 passengers", price: "₹12", photo: "images/sedan.jpg" },
  { name: "Innova Crysta",         seats: "6 passengers", price: "₹19", photo: "images/innova.jpg" },
  { name: "Mahindra Bolero",       seats: "7 passengers", price: "₹17", photo: "images/bolero.jpg" },
  { name: "Tempo Traveller",       seats: "12 to 17 passengers", price: "₹28", photo: "images/tempo.jpg" },
];
const PACKAGES = [
  { name: "Girivalam trip", info: "Pickup and drop for the 14 km full moon walk.", price: "From ₹1,500", photo: "images/sunset.jpg" },
  { name: "Temple day tour", info: "Arunachaleswarar Temple, Ramanashram and Seshadri Ashram.", price: "From ₹2,200", photo: "images/temple.jpg" },
  { name: "Sathanur Dam trip", info: "Lakeside day out with a comfortable round trip.", price: "From ₹3,000", photo: "images/lake.jpg" },
  { name: "Airport transfer", info: "Chennai, Bengaluru and Trichy at a fixed price.", price: "Ask for quote", photo: "images/road.jpg" },
];
// ========================

const wa = (m) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(m)}`;
const hookWa = () => document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
document.getElementById("call").href = "tel:" + PHONE_NUMBER;

const sel = document.getElementById("f-car");
document.getElementById("cars").innerHTML = VEHICLES.map(v => `
  <article class="car">
    <div class="ph"><img src="${v.photo}" alt="${v.name}" loading="lazy"></div>
    <div class="in"><h3>${v.name}</h3><small>${v.seats}</small>
      <div class="price">${v.price}<small> per km</small></div>
      <a class="btn wa" data-wa="Hi, I want the price for ${v.name}.">Ask for quote</a></div>
  </article>`).join("");
VEHICLES.forEach(v => sel.insertAdjacentHTML("beforeend", `<option>${v.name}</option>`));

document.getElementById("pkgs").innerHTML = PACKAGES.map(p => `
  <article class="pkg"><img src="${p.photo}" alt="" loading="lazy">
    <div class="in"><h3>${p.name}</h3><p>${p.info}</p><strong>${p.price}</strong>
      <a class="btn" data-wa="Hi, I am interested in the ${p.name} package.">Book this package</a></div>
  </article>`).join("");
hookWa();

document.getElementById("send").addEventListener("click", () => {
  const g = (id) => document.getElementById(id).value.trim() || "-";
  window.open(wa(`Hi, I want to book a taxi.\nName: ${g("f-name")}\nFrom: ${g("f-from")}\nTo: ${g("f-to")}\nDate: ${g("f-date")}\nVehicle: ${g("f-car")}\nPeople: ${g("f-pax")}`), "_blank", "noopener");
});

// hero slideshow
const slides = document.querySelectorAll(".slide"); let i = 0;
setInterval(() => { slides[i].classList.remove("on"); i = (i + 1) % slides.length; slides[i].classList.add("on"); }, 6000);

// nav background after scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("solid", scrollY > 60);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
