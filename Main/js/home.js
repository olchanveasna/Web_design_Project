// Simple homepage search (beginner-friendly)
const searchForm = document.getElementById("searchForm");
const searchText = document.getElementById("searchText");
const searchCategory = document.getElementById("searchCategory");
const searchLocation = document.getElementById("searchLocation");

const cards = document.querySelectorAll(".searchable");
const trendingButtons = document.querySelectorAll(".trending button");

// Check each card and show only the cards that match.
function searchCards() {
    const word = searchText.value.toLowerCase();
    const category = searchCategory.value;
    const location = searchLocation.value;

    cards.forEach(function(card) {
        const cardText = card.innerText.toLowerCase();
        const cardCategory = card.dataset.category;
        const cardLocation = card.dataset.location;

        const matchWord = cardText.includes(word);
        const matchCategory = category === "all" || category === cardCategory;
        const matchLocation = location === "all" || location === cardLocation;

        if (matchWord && matchCategory && matchLocation) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("popular-destinations").scrollIntoView({
        behavior: "smooth"
    });
}

// When the user presses Search.
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    searchCards();
});

// When the user clicks a trending word.
trendingButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        searchText.value = button.dataset.search;
        searchCategory.value = "all";
        searchLocation.value = "all";
        searchCards();
    });
});

// Update results when category or location changes.
searchCategory.addEventListener("change", searchCards);
searchLocation.addEventListener("change", searchCards);
