// [category, city, name, address, description, rating, reviews, phone, Wikimedia Commons file]
const businesses = [
    ["hotel", "Siem Reap", "Sokha Angkor Resort", "Siem Reap (Near Old Market / Night Market)", "Luxury Khmer-styled resort with saltwater pool, spa and shuttle to Angkor Wat.", "4.9", "1,240", "+855 63 969 999", "Grand Hotel dAngkor SiemReap.jpg"],
    ["moto", "Siem Reap", "Angkor Wheels & Moto Hub", "Siem Reap (Sivatha Road)", "Honda Scoopy, Click and trail bikes with helmets, lock and roadside support.", "4.8", "310", "+855 12 345 678", "Asia Motorcycle Tour.jpg"],
    ["bus", "Phnom Penh", "Giant Ibis Transport", "Phnom Penh & Siem Reap", "Sleeper bus and minivan network with Wi-Fi and USB power.", "4.7", "850", "+855 23 999 333", "Cambodian transport 04 bus.jpg"],
    ["car", "Phnom Penh", "Cambodia Private Chauffeur & SUV", "Phnom Penh / Nationwide", "English-speaking private drivers with comfortable SUVs.", "4.9", "190", "", "Hummer in Cambodia.jpg"],
    ["dining", "Phnom Penh", "Romdeng Heritage Khmer Kitchen", "Phnom Penh (Street 174)", "Regional Khmer specialties, prahok dips and fish amok.", "4.8", "920", "", "Fish Amok with Rice.jpg"],
    ["tour", "Siem Reap", "Sok Dara — Angkor Expert Guide", "Siem Reap", "Licensed guide specializing in Angkor temple history.", "5.0", "260", "", "Angkor Thom, Bayón 37.jpg"],
    ["hotel", "Kampot", "The Columns Boutique Stay", "Kampot (Riverside Old Town)", "French colonial hotel two minutes from the Kampot riverfront.", "4.7", "340", "+855 33 932 777", "Colonial houses Kampot.jpg"],
    ["moto", "Kampot", "Kampot Moto Explorers", "Kampot (Near Durian Roundabout)", "125cc-150cc scooters suited to the Bokor mountain climb.", "4.9", "185", "+855 33 887 766", "Kampot Riverfront Scene - Kampot - Cambodia (48501740381).jpg"]
];
const labels = { hotel: "Hotels & Stays", moto: "Motorbike Rental", bus: "Bus Transportation", car: "Car Rental", dining: "Restaurants & Dining", tour: "Tour Guides" };

const searchInput = document.getElementById("searchInput");
const citySelect = document.getElementById("citySelect");
const buttons = document.querySelectorAll(".category-btn");
let activeCategory = "all";

function card([cat, city, name, address, text, rating, reviews, phone, file]) {
    const path = encodeURIComponent(file);
    return `
    <article class="business-card">
        <div class="business-photo">
            <img src="https://commons.wikimedia.org/wiki/Special:FilePath/${path}?width=800" alt="${labels[cat]} in Cambodia" loading="lazy">
            <span class="business-type">${labels[cat]}</span>
            <span class="rating">★ ${rating} (${reviews})</span>
        </div>
        <div class="business-info">
            <small>${address}</small>
            <h3>${name}</h3>
            <p>${text}</p>
            ${phone ? `<div class="contact-box"><span>Phone:<b>${phone}</b></span></div>` : ""}
            <div class="business-actions"><a href="detail.html">View Details →</a></div>
            <a class="photo-credit" href="https://commons.wikimedia.org/wiki/File:${path}" target="_blank" rel="noopener">Photo: Wikimedia Commons</a>
        </div>
    </article>`;
}

function render() {
    const word = searchInput.value.trim().toLowerCase();
    const list = businesses.filter(b =>
        (activeCategory === "all" || b[0] === activeCategory) &&
        (citySelect.value === "all" || b[1] === citySelect.value) &&
        `${labels[b[0]]} ${b[2]} ${b[3]} ${b[4]}`.toLowerCase().includes(word));
    document.getElementById("grid").innerHTML = list.map(card).join("");
    document.getElementById("resultCount").textContent = list.length
        ? `${list.length} recommended ${list.length === 1 ? "service" : "services"} shown`
        : "No services match. Press Reset to see all.";
}

function setCategory(category) {
    activeCategory = category;
    buttons.forEach(b => b.classList.toggle("active", b.dataset.category === category));
    render();
}

searchInput.addEventListener("input", render);
citySelect.addEventListener("change", render);
buttons.forEach(b => b.addEventListener("click", () => setCategory(b.dataset.category)));
document.getElementById("resetBtn").addEventListener("click", () => {
    searchInput.value = "";
    citySelect.value = "all";
    setCategory("all");
});
render();
