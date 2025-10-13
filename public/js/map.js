mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: "map", // container ID
    style: "mapbox://styles/mapbox/streets-v11", // style URL
    center: listing.geometry.coordinates, // Use the coordinates from the listing
    zoom: 9, // starting zoom
});

// Create a popup, but don't try to set its location
const popup = new mapboxgl.Popup({ offset: 25 })
    .setHTML(
        `<h4>${listing.title}</h4><p>${listing.location}</p>`
    );

// Create the marker
const marker = new mapboxgl.Marker({ color: "red" })
    .setLngLat(listing.geometry.coordinates) // Set the marker's position
    .setPopup(popup) // Attach the popup to the marker
    .addTo(map);