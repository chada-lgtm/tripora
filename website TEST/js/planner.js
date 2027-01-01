const tripForm = document.getElementById("trip-form");
const tripResult = document.getElementById("trip-result");

tripForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const destination = document.getElementById("destination").value;
    const departureDate = document.getElementById("departure-date").value;
    const returnDate = document.getElementById("return-date").value;
    const travelers = document.getElementById("travelers").value;

    const selectedActivities = document.querySelectorAll(
        'input[name="activity"]:checked'
    );

    const activities = [];

    selectedActivities.forEach(function(activity) {
        activities.push(activity.value);
    });

    const start = new Date(departureDate);
    const end = new Date(returnDate);

    if (end < start) {
        tripResult.textContent =
            "Error: The return date must be after the departure date.";
        return;
    }

    if (activities.length === 0) {
        tripResult.textContent =
            "Please select at least one activity.";
        return;
    }

    const difference = end - start;
    const numberOfDays = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    ) + 1;

    const destinationIdeas = {

        Switzerland: "Discover snowy mountains, beautiful villages and amazing winter views.",

        Lapland: "Experience snowy forests, northern lights and the magical atmosphere of Finland.",

        Prague: "Explore historic streets, beautiful architecture and traditional winter markets.",

        Iceland: "Discover frozen waterfalls, snowy landscapes and natural wonders.",

        Turkey: "Explore Istanbul's historic places, traditional markets and beautiful Bosphorus views.",

        Japan: "Discover Hokkaido's snowy landscapes, Japanese culture and traditional food."

    };

    const activityPlans = {

        Beach: {
            morning: "Enjoy the beach and discover the beautiful coastline.",
            afternoon: "Explore the seaside and enjoy beach activities.",
            evening: "Watch the sunset and relax near the sea."
        },

        Nature: {
            morning: "Explore beautiful natural landscapes.",
            afternoon: "Enjoy a walk and discover scenic viewpoints.",
            evening: "Relax and enjoy the peaceful atmosphere."
        },

        Sightseeing: {
            morning: "Visit famous attractions and discover the destination.",
            afternoon: "Explore the streets and take beautiful photographs.",
            evening: "Enjoy the city views and discover local places."
        },

        Workshops: {
            morning: "Participate in a creative or traditional workshop.",
            afternoon: "Learn new skills through a hands-on activity.",
            evening: "Discover local crafts and workshop experiences."
        },

        Culture: {
            morning: "Visit historical places and learn about local traditions.",
            afternoon: "Explore cultural attractions and traditional architecture.",
            evening: "Discover local customs and cultural experiences."
        },

        "Local Food": {
            morning: "Discover a local café and try a traditional breakfast.",
            afternoon: "Taste traditional dishes at a local restaurant.",
            evening: "Enjoy a warm drink and discover local food."
        },

        Adventure: {
            morning: "Discover an exciting outdoor activity.",
            afternoon: "Explore new places and enjoy an adventure.",
            evening: "Relax after a day full of activities."
        },

        Museums: {
            morning: "Visit a museum and discover the destination's history.",
            afternoon: "Explore exhibitions and cultural collections.",
            evening: "Enjoy some free time after your museum visit."
        },

        Skiing: {
            morning: "Enjoy a skiing session and discover the snowy slopes.",
            afternoon: "Continue skiing and explore the mountain scenery.",
            evening: "Relax and enjoy the beautiful winter atmosphere."
        }

    };

    let result = `
        <h2>Your Winter Trip Is Ready!</h2>

        <p><strong>Destination:</strong> ${destination}</p>
        <p><strong>Departure:</strong> ${departureDate}</p>
        <p><strong>Return:</strong> ${returnDate}</p>
        <p><strong>Travelers:</strong> ${travelers}</p>
        <p><strong>Duration:</strong> ${numberOfDays} day(s)</p>

        <h3>Your Selected Activities</h3>
        <p>${activities.join(", ")}</p>

        <h3>Your Destination Guide</h3>
        <p>${destinationIdeas[destination] || "Discover the destination and enjoy your trip!"}</p>

        <h3>Your Daily Programme</h3>
    `;

for (let i = 0; i < numberOfDays; i++) {

    const activity = activities[i % activities.length];

    const plan = activityPlans[activity];

    if (!plan) {
        continue;
    }

    result += `
        <div class="daily-plan">

            <h3>Day ${i + 1} - ${activity}</h3>

            <p><strong>Morning:</strong> ${plan.morning}</p>

            <p><strong>Afternoon:</strong> ${plan.afternoon}</p>

            <p><strong>Evening:</strong> ${plan.evening}</p>

        </div>
    `;
}

    tripResult.innerHTML = result;

});

const clearButton = document.getElementById("clear-button");

clearButton.addEventListener("click", function() {

    tripResult.innerHTML = "";

    tripForm.reset();

});

