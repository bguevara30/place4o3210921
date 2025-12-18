/* Initializes the map and sets up the map with 0 functionalities */
function initMap() {
  const map = new google.maps.Map(document.getElementById("map"), {
  center: { lat: 34.23929739779683, lng: -118.52931637086989 },
  zoom: 17,
  mapId: "5c6e410ac3d7563e64f69fd4",
  disableDefaultUI: true,
  gestureHandling: 'none',
});

    /* Defines the corners for each building by using their coordinates */
    const chaparralHall = [
            { lat: 34.23789775038199, lng: -118.52694133807675 },
            { lat: 34.2379703703718, lng: -118.52708953013055 },
            { lat: 34.23825863231049, lng: -118.52725716820015 },
            { lat: 34.238579712664155, lng: -118.52725641771896 },
            { lat: 34.23858146361553, lng: -118.52672499506485},
            { lat: 34.23790055827844, lng: -118.52671510929332},
            { lat: 34.23789775038199, lng: -118.52694133807675 }
        ];

    const cypressHall = [
            { lat: 34.23603263875229, lng: -118.53008013555734 },
            { lat: 34.23670529820551, lng: -118.53008013555734 },
            { lat: 34.23670686616998, lng: -118.5292778702663 },
            { lat: 34.236034206729286, lng: -118.5292778702663 },
            { lat: 34.23603263875229, lng: -118.53008013555734 }
        ];
    
    const library = [
        { lat: 34.23964177923784, lng: -118.52989638227996 },
        { lat: 34.23990349110243, lng: -118.52989797713103 },
        { lat: 34.239904150325266, lng: -118.5300311471963 },
        { lat: 34.24039263301509, lng: -118.53003194462164 },
        { lat: 34.2403920553582, lng: -118.52862192500629 },
        { lat: 34.23990509301539, lng: -118.52862308649378 },
        { lat: 34.23990524311169, lng: -118.52874678854924 },
        { lat: 34.23964484970223, lng: -118.52874758597477 },
        { lat: 34.23964287202768, lng: -118.52919733397965 },
        { lat: 34.23953739598456, lng: -118.52913274251087 },
        { lat: 34.239489700392056, lng: -118.52927968357997 },
        { lat: 34.23948914604964, lng: -118.52936953758342 },
        { lat: 34.23953349330443, lng: -118.52950901245734 },
        { lat: 34.239642143979935, lng: -118.52944463943862 },
        { lat: 34.23964177923784, lng: -118.52989638227996 }
    ];

    const src = [
        { lat: 34.2393285542874, lng: -118.52517536363263},    
        { lat: 34.24059451786913, lng: -118.52519196178503},
        { lat: 34.24060235732903, lng: -118.52472729276302},
        { lat: 34.23933346683435, lng: -118.52471583963867},
        { lat: 34.2393285542874, lng: -118.52517536363263}
    ];

    const eucalyptusHall = [
        { lat: 34.238219843025576, lng: -118.52770566896657 },
        { lat: 34.239137171178044, lng: -118.52767409425996 },
        { lat: 34.23912655305056, lng: -118.52855583763638 },
        { lat: 34.23875181620077, lng: -118.52856924868195 },
        { lat: 34.23875120210171, lng: -118.5287972638778 },
        { lat: 34.23817420321412, lng: -118.52879916048606 },
        { lat: 34.238219843025576, lng: -118.52770566896657 }
    ];

    /* Unique Component: Polygons */
    /* Creates the polygons using the defined corders for map use */
    const chaparralHallPolygon = new google.maps.Polygon({ paths: chaparralHall });
    const cypressHallPolygon = new google.maps.Polygon({ paths: cypressHall });
    const libraryPolygon = new google.maps.Polygon({ paths: library });
    const srcPolygon = new google.maps.Polygon({ paths: src });
    const eucalyptusHallPolygon = new google.maps.Polygon({ paths: eucalyptusHall });

    /* Sets up the question flow and checks for correct answers */
    let currentQuestion = "chaparralHall";
    let correctAnswer = 0;

    /* Displays the questions and listens for double-clicks */
    $('#question').text("Where is Chaparral Hall? Double-click to answer.");  
    google.maps.event.addListener(map, "dblclick", (e) => {
    if (currentQuestion === "chaparralHall") {
    
        /* Unique Component: containsLocation */
        /* Checks whether the double click lands within the polygon of the correct building */
        const isCorrect = google.maps.geometry.poly.containsLocation(e.latLng, chaparralHallPolygon);
            /* Changes the color of the polygon depending on whether the answer is correct or not */
            chaparralHallPolygon.setOptions({
                fillColor: isCorrect ? "green" : "red", 
                fillOpacity: 0.5,
                strokeColor: isCorrect ? "green" : "red"
                });

    /* Displays whether the user was correct or not and updates the score */
    if (isCorrect) {
            $('#message').text("Correct!");
            correctAnswer += 1;
        }
        else {
            $('#message').text("Incorrect.");
        }

    /* Displays the next question and updates the current question */
    $('#question').text("Where is Cypress Hall? Double-click to answer.");
    chaparralHallPolygon.setMap(map);
    currentQuestion = "cypressHall";
    } 

    else if (currentQuestion === "cypressHall") {
        const isCorrect = google.maps.geometry.poly.containsLocation(e.latLng, cypressHallPolygon);
        cypressHallPolygon.setOptions({
        fillColor: isCorrect ? "green" : "red",
        fillOpacity: 0.5,
        strokeColor: isCorrect ? "green" : "red"
      });

      if (isCorrect) {
            $('#message').text("Correct!");
            correctAnswer += 1;
        }
        else {
            $('#message').text("Incorrect.");
        }

    $('#question').text("Where is the Library? Double-click to answer.");
        cypressHallPolygon.setMap(map);
        currentQuestion = "library";
    } 

    else if (currentQuestion === "library") {
      const isCorrect = google.maps.geometry.poly.containsLocation(e.latLng, libraryPolygon);
      libraryPolygon.setOptions({
        fillColor: isCorrect ? "green" : "red",
        fillOpacity: 0.5,
        strokeColor: isCorrect ? "green" : "red"
      });

      if (isCorrect) {
            $('#message').text("Correct!");
            correctAnswer += 1;
        }
        else {
            $('#message').text("Incorrect.");
        }
    
    $('#question').text("Where is the SRC? Double-click to answer.");
        libraryPolygon.setMap(map);
        currentQuestion = "src";
    }

    else if (currentQuestion === "src") {
      const isCorrect = google.maps.geometry.poly.containsLocation(e.latLng, srcPolygon);
      srcPolygon.setOptions({
        fillColor: isCorrect ? "green" : "red",
        fillOpacity: 0.5,
        strokeColor: isCorrect ? "green" : "red"
      });

      if (isCorrect) {
            $('#message').text("Correct!");
            correctAnswer += 1;
        }
        else {
            $('#message').text("Incorrect.");
        }

    $('#question').text("Where is Eucalyptus Hall? Double-click to answer.");
        srcPolygon.setMap(map);
        currentQuestion = "eucalyptusHall";
    }

    else if (currentQuestion === "eucalyptusHall") {  
        const isCorrect = google.maps.geometry.poly.containsLocation(e.latLng, eucalyptusHallPolygon);
        eucalyptusHallPolygon.setOptions({
            fillColor: isCorrect ? "green" : "red",
            fillOpacity: 0.5,
            strokeColor: isCorrect ? "green" : "red"
        });

        if (isCorrect) {
            $('#message').text("Correct!");
            correctAnswer += 1;
        }
        else {
            $('#message').text("Incorrect.");
        }
            eucalyptusHallPolygon.setMap(map);

            /* Final message displaying the score */
            $('#question').text("All questions completed!");
                const scoreElement = document.getElementById("score");
                $('#score').text("Score: " + correctAnswer + " out of 5 correct.");
                scoreElement.style.backgroundColor = "Black";
                currentQuestion = "completed";
            }
        }
    );
}
