// ====== EDIT THESE ======
const WHATSAPP_NUMBER = "919999999999"; // country code + number, no + or spaces
const PHONE_NUMBER = "+919999999999";

const VEHICLES = [
  { name: "Sedan (Etios / Dzire)", seats: "4 seats", price: "₹12", photo: "images/sedan.jpg" },
  { name: "Innova Crysta",         seats: "6 seats", price: "₹19", photo: "images/innova.jpg" },
  { name: "Mahindra Bolero",       seats: "7 seats", price: "₹17", photo: "images/bolero.jpg" },
  { name: "Tempo Traveller",       seats: "12 to 17 seats", price: "₹28", photo: "images/tempo.jpg" },
];

const PACKAGES = [
  { name: "Girivalam trip", info: "14 km walk support, pickup and drop for full moon nights.", price: "From ₹1,500", bg: "linear-gradient(120deg,#5a3a63,#e8602c)" },
  { name: "Temple and ashram day", info: "Arunachaleswarar Temple, Ramanashram, Seshadri Ashram.", price: "From ₹2,200", bg: "linear-gradient(120deg,#2e5b45,#f5b301)" },
  { name: "Gingee Fort day trip", info: "Round trip with 3 hours at the fort.", price: "From ₹3,000", bg: "linear-gradient(120deg,#1b1030,#8a3f6b)" },
  { name: "Airport transfer", info: "Chennai, Bengaluru and Trichy. Fixed price, no surprises.", price: "Ask for quote", bg: "linear-gradient(120deg,#244a7a,#7fc4ff)" },
];
// ========================

const wa = (msg) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

document.querySelectorAll("[data-wa]").forEach(a => {
  a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener";
});
document.getElementById("call").href = "tel:" + PHONE_NUMBER;

const carsEl = document.getElementById("cars");
const sel = document.getElementById("f-car");
VEHICLES.forEach(v => {
  carsEl.insertAdjacentHTML("beforeend", `
    <article class="car">
      <div class="pic"><svg viewBox="0 0 220 90"><use href="#car"/></svg>
        <img src="${v.photo}" alt="${v.name}" onerror="this.remove()"></div>
      <h3>${v.name}</h3><small>${v.seats}</small>
      <div class="price">${v.price}<small> per km</small></div>
      <a class="btn wa" target="_blank" rel="noopener" href="${wa(`Hi, I want the price for ${v.name}.`)}">Ask for quote</a>
    </article>`);
  sel.insertAdjacentHTML("beforeend", `<option>${v.name}</option>`);
});

const pkgsEl = document.getElementById("pkgs");
PACKAGES.forEach(p => {
  pkgsEl.insertAdjacentHTML("beforeend", `
    <article class="pkg">
      <div class="top" style="background:${p.bg}"><span>${p.name}</span></div>
      <div class="in"><p>${p.info}</p><strong>${p.price}</strong>
        <a class="btn" target="_blank" rel="noopener" href="${wa(`Hi, I am interested in the ${p.name} package.`)}">Book this package</a></div>
    </article>`);
});

document.getElementById("send").addEventListener("click", () => {
  const g = (id) => document.getElementById(id).value.trim() || "-";
  const msg = `Hi, I want to book a taxi.\nName: ${g("f-name")}\nFrom: ${g("f-from")}\nTo: ${g("f-to")}\nDate: ${g("f-date")}\nVehicle: ${g("f-car")}\nPeople: ${g("f-pax")}`;
  window.open(wa(msg), "_blank", "noopener");
});
