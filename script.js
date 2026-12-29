

$(document).ready(function() {

    // TRAILS DATA

    var trails = [

        {
            id: 1,
            name: "Qammoua Forest Trail",
            region: "Qammoua",
            difficulty: "Easy",
            distance: "3.2 km",
            duration: "1.5 hours",
            rating: "4.8",
            image: "https://images.unsplash.com/photo-1448375240586-882707db888b",
            description: "Explore the beautiful green forests of Qammoua and enjoy a peaceful walking experience surrounded by nature."
        },

        {
            id: 2,
            name: "Fnaidek Forest Walk",
            region: "Fnaidek",
            difficulty: "Moderate",
            distance: "6 km",
            duration: "2 hours",
            rating: "4.7",
            image: "https://images.unsplash.com/photo-1511497584788-876760111969",
            description: "Discover the natural beauty of Fnaidek through its peaceful forests and scenic walking paths."
        },

        {
            id: 3,
            name: "Wadi El Salib",
            region: "Wadi El Salib",
            difficulty: "Challenging",
            distance: "10 km",
            duration: "4 hours",
            rating: "4.9",
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
            description: "Enjoy a mountain adventure with beautiful views and unforgettable natural scenery."
        },

        {
            id: 4,
            name: "Andqet Nature Walk",
            region: "Andqet",
            difficulty: "Easy",
            distance: "4 km",
            duration: "1.5 hours",
            rating: "4.6",
            image: "https://images.unsplash.com/photo-1472396961693-142e6e269027",
            description: "Walk through beautiful natural landscapes and discover the peaceful atmosphere of Andqet."
        },

        {
            id: 5,
            name: "Qammoua Mountain Route",
            region: "Qammoua",
            difficulty: "Challenging",
            distance: "8 km",
            duration: "3 hours",
            rating: "4.8",
            image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1",
            description: "A mountain route for adventure lovers who enjoy exploring nature and mountain views."
        },

        {
            id: 6,
            name: "Ehden Forest Walk",
            region: "Ehden",
            difficulty: "Moderate",
            distance: "5 km",
            duration: "2 hours",
            rating: "4.7",
            image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
            description: "Discover a peaceful forest environment surrounded by trees and beautiful natural scenery."
        }

    ];


    // FAVORITES

    var favorites = [];

    var showingFavorites = false;


    // DISPLAY TRAILS

    function displayTrails(list) {

        $("#trailsContainer").empty();

        if (list.length === 0) {

            $("#noResults").show();

            return;
        }

        $("#noResults").hide();

        $.each(list, function(index, trail) {

            var heartClass = "";

            if (favorites.includes(trail.id)) {
                heartClass = "selected";
            }

            var card = `

                <div class="trail-card">

                    <div class="trail-image">

                        <img src="${trail.image}"
                             alt="${trail.name}">

                        <button class="favorite ${heartClass}"
                                data-id="${trail.id}">
                            ♥
                        </button>

                    </div>


                    <div class="trail-info">

                        <span class="difficulty ${trail.difficulty}">
                            ${trail.difficulty}
                        </span>

                        <h3>${trail.name}</h3>

                        <p class="location">
                            📍 ${trail.region} - Akkar
                        </p>


                        <div class="trail-stats">

                            <span>⌁ ${trail.distance}</span>

                            <span>◷ ${trail.duration}</span>

                            <span>★ ${trail.rating}</span>

                        </div>


                        <button class="view-btn"
                                data-id="${trail.id}">
                            View Details →
                        </button>

                    </div>

                </div>

            `;

            $("#trailsContainer").append(card);

        });

    }


    // SEARCH AND FILTER

    function searchTrails() {

        var searchText =
            $("#searchInput").val().toLowerCase().trim();

        var difficulty =
            $("#difficultyFilter").val();

        var region =
            $("#regionFilter").val();


        var filteredTrails = trails.filter(function(trail) {

            var matchesSearch =
                trail.name.toLowerCase().includes(searchText) ||
                trail.region.toLowerCase().includes(searchText);

            var matchesDifficulty =
                difficulty === "all" ||
                trail.difficulty === difficulty;

            var matchesRegion =
                region === "all" ||
                trail.region === region;


            return matchesSearch &&
                   matchesDifficulty &&
                   matchesRegion;

        });


        if (showingFavorites) {

            filteredTrails = filteredTrails.filter(function(trail) {

                return favorites.includes(trail.id);

            });

        }

        displayTrails(filteredTrails);

    }


    // SEARCH BUTTON

    $("#searchBtn").click(function() {

        showingFavorites = false;

        $("#allTrails").addClass("active");

        $("#myFavorites").removeClass("active");

        searchTrails();

    });


    // SEARCH USING ENTER

    $("#searchInput").keypress(function(event) {

        if (event.which === 13) {

            $("#searchBtn").click();

        }

    });


    // FAVORITE BUTTON

    $("#trailsContainer").on("click", ".favorite", function() {

        var id = Number($(this).attr("data-id"));


        if (favorites.includes(id)) {

            favorites = favorites.filter(function(item) {

                return item !== id;

            });

        } else {

            favorites.push(id);

        }

        searchTrails();

    });


    // SHOW FAVORITES

    $("#myFavorites").click(function() {

        showingFavorites = true;

        $("#myFavorites").addClass("active");

        $("#allTrails").removeClass("active");

        searchTrails();

    });


    // SHOW ALL TRAILS

    $("#allTrails").click(function() {

        showingFavorites = false;

        $("#allTrails").addClass("active");

        $("#myFavorites").removeClass("active");

        searchTrails();

    });


    // VIEW DETAILS

    $("#trailsContainer").on("click", ".view-btn", function() {

        var id = Number($(this).attr("data-id"));


        var trail = trails.find(function(item) {

            return item.id === id;

        });


        if (!trail) {
            return;
        }


        $("#detailImage").attr("src", trail.image);

        $("#detailTitle").text(trail.name);

        $("#detailLocation").text(
            "📍 " + trail.region + " - Akkar"
        );

        $("#detailDescription").text(trail.description);

        $("#detailDistance").text(
            "Distance: " + trail.distance
        );

        $("#detailDuration").text(
            "Duration: " + trail.duration
        );

        $("#detailDifficulty").text(
            "Difficulty: " + trail.difficulty
        );

        $("#detailRating").text(
            "Rating: ★ " + trail.rating
        );


        $("#detailMapLink").attr(
            "href",
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(trail.region + ", Akkar, Lebanon")
        );


        $("#detailsModal").css("display", "flex");

    });


    // CLOSE MODAL

    $(".close").click(function() {

        $("#detailsModal").hide();

    });


    $("#detailsModal").click(function(event) {

        if (event.target.id === "detailsModal") {

            $("#detailsModal").hide();

        }

    });


    // RESET SEARCH

    $("#resetSearch").click(function() {

        $("#searchInput").val("");

        $("#difficultyFilter").val("all");

        $("#regionFilter").val("all");

        showingFavorites = false;

        $("#allTrails").addClass("active");

        $("#myFavorites").removeClass("active");

        searchTrails();

    });


    // INITIAL DISPLAY

    displayTrails(trails);


});

// FLIP REGION CARD USING ARROWS

$(".flip-btn").click(function(e) {

    e.stopPropagation();

    $(this).closest(".region-card").toggleClass("is-flipped");

});


/// CONTACT FORM

$("#contactForm").submit(function(event) {

    event.preventDefault();

    let name = $("#name").val();

    $("#formMessage")
        .html(
            "✓ Message Sent Successfully!<br>" +
            "Thank you for reaching out! " +
            "We'll get back to you soon."
        )
        .addClass("success-message");

    $("#contactForm")[0].reset();

});