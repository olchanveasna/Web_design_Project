// [category, city, name, address, description, rating, reviews, phone, Wikimedia Commons file, facebook]
const businesses = [
    [
        "hotel", "Siem Reap",
        "Sokha Angkor Resort",
        "Siem Reap",
        "Luxury Khmer-style resort with swimming pool and spa.",
        "4.9", "1240", "+855 63 969 999",
        "https://cf.bstatic.com/xdata/images/hotel/max1024x768/795373876.jpg?k=64bd4f9ec523d50e4eed77928a11ea1b9ecd6691558c65c17845ea9e945445f0&o=",
        "https://www.facebook.com/sokhasiemreapresort"
    ],

    [
        "hotel", "Kampot",
        "The Columns",
        "37, Kampot, Cambodia",
        "Boutique hotel in a restored French colonial building.",
        "4.6", "390", "+855 89 228 300",
        "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0d/6c/10/ea/hotel-exterior-night.jpg?w=900&h=-1&s=1",
        null
    ],

    [
        "hotel", "Kampot",
        "Chateau Kampot",
        "Street #705, Kampot",
        "Boutique hotel in Kampot city center.",
        "5.0", "107", "+855 60 968 968",
        "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/5f/59/77/our-rooftop-swimming.jpg?w=900&h=500&s=1",
        null
    ],

    [
        "hotel", "Kampot",
        "Rikitikitavi Hotel",
        "Riverside Road, Kampot",
        "Riverside hotel with restaurant and bar.",
        "4.5", "1561", "+855 17 306 557",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIXrCyns52Q5LwKcTSrWkhbQsqP3fcTTBESURq8tWyEe7uoPCUlA6uvg4&s=10",
        null
    ],

    [
        "hotel", "Kampot",
        "Sabay Beach Kampot",
        "Riverside Road, Kampot",
        "Riverside resort with restaurant and scenic views.",
        "4.8", "440", "+855 31 417 9304",
        "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/39/38/ba/cocktail-table.jpg?w=900&h=500&s=1",
        null
    ],

    [
        "moto", "Kampot",
        "Motorbike Kampot",
        "Kampot, Cambodia",
        "Motorbike and scooter rental service.",
        "5.0", "236", "+855 88 875 2454",
        "https://kampot-cambodia.com/wp-content/uploads/2026/03/IMG20260326124328.webp",
        null
    ],

    [
        "hotel", "Kampot",
        "Sokchea Kampot Hotel",
        "668, Andong Khmer, Kampot",
        "Modern hotel with swimming pool.",
        "4.6", "27", "+855 61 763 456",
        "https://cf.bstatic.com/xdata/images/hotel/max1024x768/893971860.jpg?k=99ebaeb178a17d0c3d3280f8c9aec06fd3c469e9252120654de5159d0bf2d076&o=",
        null
    ]
];
const labels = { hotel: "Hotels & Stays", moto: "Motorbike Rental", bus: "Bus Transportation", car: "Car Rental", dining: "Restaurants & Dining", tour: "Tour Guides" };

const searchInput = document.getElementById("searchInput");
const citySelect = document.getElementById("citySelect");
const buttons = document.querySelectorAll(".category-btn");
let activeCategory = "all";

function card([cat, city, name, address, text, rating, reviews, phone, file, facebook]) {
    // const path = encodeURIComponent(file);
    return `
    <article class="business-card">
        <div class="business-photo">
            <img src="${file}" alt="${name}" loading="lazy">
            <span class="business-type">${labels[cat]}</span>
            <span class="rating">★ ${rating} (${reviews})</span>
        </div>
        <div class="business-info">
            <small>${address}</small>
            <h3>${name}</h3>
            <p>${text}</p>
            ${phone ? `<div class="contact-box"><span>Phone:<b>${phone}</b></span></div>` : ""}
            <div class="business-actions">
                <a href="${facebook || '#'}"
                target="${facebook ? '_blank' : '_self'}"
                rel="noopener noreferrer"
                class="${facebook ? 'facebook-link' : 'disabled'}">
                    ${facebook ? 'Visit Facebook →' : 'Page unavailable'}
                </a>
            </div>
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
