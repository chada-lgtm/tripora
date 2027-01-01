
const searchInput = document.getElementById("search-input");

const destinationCards = document.querySelectorAll(".destination-card");

searchInput.addEventListener("input", function() {

    
    const searchText = searchInput.value.toLowerCase();

  
    destinationCards.forEach(function(card) {

        const destinationName = card.querySelector("h3").textContent.toLowerCase();

        const destinationDescription = card.querySelector("p").textContent.toLowerCase();

      
        if (destinationName.includes(searchText) ||
            destinationDescription.includes(searchText)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


const filterButtons = document.querySelectorAll(".filter-button");


filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        
        const selectedCategory = button.getAttribute("data-filter");

        
        destinationCards.forEach(function(card) {

            const cardCategory = card.getAttribute("data-category");

            if (selectedCategory === "all" ||
                selectedCategory === cardCategory) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

        
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


const destinationInfo = {

    istanbul: {
        name: "Istanbul, Turkey",
        image: "images/turkey.jpg",
        description: "Discover Istanbul, a fascinating city where European and Asian cultures meet. Explore its historic landmarks, traditional markets and beautiful Bosphorus views.",
        bestTime: "April to May and September to November",
        language: "Turkish",
        currency: "Turkish Lira",
        places: [
            "Hagia Sophia",
            "Blue Mosque",
            "Topkapi Palace",
            "Grand Bazaar",
            "Bosphorus"
        ],
        activities: [
            "Historical sightseeing",
            "Shopping in traditional markets",
            "Boat trips",
            "Discovering Turkish culture"
        ],
        food: [
            "Kebab",
            "Baklava",
            "Turkish delight",
            "Simit"
        ]
    },

    hokkaido: {
        name: "Hokkaido, Japan",
        image: "images/hokkaido.jpg",
        description: "Explore Hokkaido, a beautiful Japanese island famous for its snowy landscapes, peaceful villages, winter festivals and natural scenery.",
        bestTime: "December to February for winter activities",
        language: "Japanese",
        currency: "Japanese Yen",
        places: [
            "Sapporo",
            "Otaru Canal",
            "Furano",
            "Niseko",
            "Lake Toya"
        ],
        activities: [
            "Skiing",
            "Snow festivals",
            "Exploring nature",
            "Visiting hot springs"
        ],
        food: [
            "Ramen",
            "Sushi",
            "Soup curry",
            "Seafood"
        ]
    },

    switzerland: {
        name: "Swiss Alps, Switzerland",
        image: "images/Switzerland2.jpg",
        description: "Discover the Swiss Alps, a spectacular mountain region with snowy peaks, charming villages, beautiful lakes and unforgettable winter scenery.",
        bestTime: "December to March for skiing and winter scenery",
        language: "German, French, Italian and Romansh",
        currency: "Swiss Franc",
        places: [
            "Zermatt",
            "Jungfrau",
            "Interlaken",
            "Grindelwald",
            "Lucerne"
        ],
        activities: [
            "Skiing",
            "Mountain hiking",
            "Cable car rides",
            "Photography"
        ],
        food: [
            "Fondue",
            "Raclette",
            "Rösti",
            "Swiss chocolate"
        ]
    },

    iceland: {
        name: "Iceland",
        image: "images/aurora.avif",
        description: "Experience Iceland's extraordinary natural beauty, including waterfalls, volcanoes, glaciers and the magical Northern Lights.",
        bestTime: "June to August for milder weather; September to March for Northern Lights opportunities",
        language: "Icelandic",
        currency: "Icelandic Krona",
        places: [
            "Reykjavik",
            "Blue Lagoon",
            "Golden Circle",
            "Skogafoss Waterfall",
            "Jokulsarlon Glacier Lagoon"
        ],
        activities: [
            "Exploring waterfalls",
            "Discovering glaciers",
            "Northern Lights viewing",
            "Nature photography"
        ],
        food: [
            "Icelandic lamb",
            "Fresh seafood",
            "Skyr",
            "Traditional fish dishes"
        ]
    },

    santorini: {
        name: "Santorini, Greece",
        image: "images/santorini3.jpg",
        description: "Discover Santorini, a beautiful Greek island known for its white houses, blue domes, volcanic landscapes and breathtaking sea views.",
        bestTime: "April to June and September to October",
        language: "Greek",
        currency: "Euro",
        places: [
            "Oia",
            "Fira",
            "Red Beach",
            "Akrotiri",
            "Imerovigli"
        ],
        activities: [
            "Sightseeing",
            "Exploring villages",
            "Boat excursions",
            "Discovering Greek culture"
        ],
        food: [
            "Moussaka",
            "Greek salad",
            "Souvlaki",
            "Baklava"
        ]
    },

    bali: {
        name: "Bali, Indonesia",
        image: "images/BALII.jpg",
        description: "Explore Bali, a tropical island famous for its beautiful beaches, green rice terraces, traditional temples and rich cultural heritage.",
        bestTime: "April to October",
        language: "Indonesian and Balinese",
        currency: "Indonesian Rupiah",
        places: [
            "Ubud",
            "Tanah Lot Temple",
            "Uluwatu Temple",
            "Tegallalang Rice Terraces",
            "Nusa Penida"
        ],
        activities: [
            "Beach activities",
            "Visiting temples",
            "Exploring nature",
            "Discovering local traditions"
        ],
        food: [
            "Nasi Goreng",
            "Satay",
            "Nasi Campur",
            "Mie Goreng"
        ]
    },

    italy: {
        name: "Rome, Italy",
        image: "images/italy.jpg",
        description: "Discover Italy through its beautiful capital, Rome. Explore ancient monuments, impressive architecture, art, history and delicious Italian cuisine.",
        bestTime: "April to June and September to October",
        language: "Italian",
        currency: "Euro",
        places: [
            "Colosseum",
            "Trevi Fountain",
            "Vatican City",
            "Pantheon",
            "Roman Forum"
        ],
        activities: [
            "Historical sightseeing",
            "Visiting museums",
            "Exploring Italian markets",
            "Discovering Italian culture"
        ],
        food: [
            "Pizza",
            "Pasta",
            "Lasagna",
            "Gelato",
            "Tiramisu"
        ]
    }

};




const exploreButtons = document.querySelectorAll(".explore-button");


const destinationDetails = document.getElementById("destination-details");

exploreButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedDestination = button.getAttribute("data-destination");

        const info = destinationInfo[selectedDestination];

        destinationDetails.innerHTML = `
            <h2>${info.name}</h2>
            <img src="${info.image}" alt="${info.name}" class="destination-detail-image">
             
            <p>${info.description}</p>

            <h3>Best Time to Visit</h3>
            <p>${info.bestTime}</p>

            <h3>Language</h3>
            <p>${info.language}</p>

            <h3>Currency</h3>
            <p>${info.currency}</p>

            <h3>Popular Places</h3>
            <ul>
                ${info.places.map(function(place) {
                    return `<li>${place}</li>`;
                }).join("")}
            </ul>

            <h3>Popular Activities</h3>
            <ul>
                ${info.activities.map(function(activity) {
                    return `<li>${activity}</li>`;
                }).join("")}
            </ul>

            <h3>Famous Food</h3>
            <ul>
                ${info.food.map(function(food) {
                    return `<li>${food}</li>`;
                }).join("")}
            </ul>
        `;

        destinationDetails.style.display = "block";

        destinationDetails.scrollIntoView({
            behavior: "smooth"
        });

    });

});

