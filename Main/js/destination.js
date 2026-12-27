//filter + Grid
const destGrid = document.getElementById("destGrid");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const categoryButtons = document.querySelectorAll(".category-btn");
// =====overlay====
const overlay = document.getElementById("overlay");
const panel = document.getElementById("panel");
const panelCategory = document.getElementById("panelCategory");
const panelContent = document.getElementById("panelContent");
const panelCta = document.getElementById("panelLink");
const closeBtn = document.getElementById("closeBtn");
const dismissBtn = document.getElementById("dismissBtn");

let activeCategory = "all";     //"all" from data-category of All destination

function Card(d){
    return `
        <article class="dest-card">
            <div class="dest-image">
                <img src="${d.image}" alt="${d.name}">
                <span class="dest-tag">${categoryNames[d.category]}</span>
                <div class="dest-title">
                    <span class="dest-region">${d.region}</span>
                    <h3 class="dest-name">${d.name}</h3>
                </div>
            </div>
            <div class="dest-body">
                <div class="dest-best">
                    <span class="dest-label">Best for</span>
                    <p>${d.bestFor}</p>
                </div>
                <div class="dest-highlights">
                    <span class="dest-label">Highlights</span>
                    <p>${d.highlights}</p>
                </div>
                <div class="dest-tip">
                    <p><strong>Quick Tip:</strong> ${d.tip}</p>
                </div>
                <div class="dest-actions">
                    <button class="btn btn-primary dest-btn" data-id="${d.id}">Explore Destination & Services →</button>
                    <a href="discover.html" class="dest-link">View Local Recommendations</a>
                </div>
            </div>
        </article>
    `;
};
function showCard(list){
    destGrid.innerHTML=list.map(Card).join("");
    resultCount.textContent=`Showing ${list.length} feature destination in Cambodia`;
    emptyMessage.hidden=list.length>0;
}
showCard(destinations);
function applyFilter(){
    const keyword=searchInput.value.trim().toLowerCase();
    const filtered = destinations.filter(d => {
        const matchCategory = activeCategory ==="all" || d.category === activeCategory;
        const text = `${d.name} ${d.region} ${d.bestFor} ${d.highlights}`.toLowerCase();
        const matchSearch = text.includes(keyword);
        return matchCategory && matchSearch;
    });
    showCard(filtered);
    
}
searchInput.addEventListener("input",applyFilter);

categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        categoryButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category;
        applyFilter();
    });
});

// --------- side panel -----------

function openPanel(id){
    const d = destinations.find(item => item.id === id);
    if(!d) return;
    panelCategory.textContent = categoryNames[d.category];
    panelContent.innerHTML = `
        <h2>${d.name}</h2>
        <p class="panel-subtitle">${d.subtitle}</p>
        <img class="panel-img" src="${d.panelImage || d.image}" alt="${d.name}">
        <h4>Top Attractions</h4>
        <ul>
            ${d.attractions.map(a => `<li>${a}</li>`).join("")}
        </ul>
        <div class="panel-season">
            <div class="panel-season-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
                </svg>
                Best Travel Season
            </div>
            <p><strong>Season:</strong> ${d.season}</p>
        </div>
        <h4>Getting Around</h4>
        <p>${d.transport}</p>
        <a class="panel-map" href="${d.mapUrl}" target="_blank" rel="noopener">
        📍 View on Google Maps
        </a>
    `;
    panelLink.textContent=`Discover service in ${d.shortName}`;
    panel.classList.add("open");
    overlay.classList.add("show");
    panel.setAttribute("aria-hidden", "false");
}

function closePanel() {
    panel.classList.remove("open");
    overlay.classList.remove("show");
    panel.setAttribute("aria-hidden", "true");
}

destGrid.addEventListener("click", e => {
    const btn = e.target.closest(".dest-btn");
    if (btn) openPanel(btn.dataset.id);
});

closeBtn.addEventListener("click", closePanel);
dismissBtn.addEventListener("click", closePanel);
overlay.addEventListener("click", closePanel);
document.addEventListener("keydown", e => {
    if (e.key === "Escape") closePanel();
});