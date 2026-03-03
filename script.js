
//for hero section//
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[n].classList.add('active');
    dots[n].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// Auto change every 5 seconds
setInterval(nextSlide, 5000);



function getDirections(lat, lng, label) {
    const statusText = document.getElementById('distDisplay');
    statusText.innerHTML = "<em>Finding your location...</em>";

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;

                // Google Maps Direction URL (Origin to Destination)
                const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${lat},${lng}&travelmode=driving`;

                statusText.innerHTML = "<strong>Status:</strong> Redirecting to Maps...";
                
                // Naya tab mein Google Maps kholna
                window.open(mapsUrl, '_blank');
            },
            (error) => {
                // Agar user permission na de ya GPS band ho
                console.error(error);
                alert("GPS Permission denied. Opening standard location instead.");
                window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`, '_blank');
                statusText.innerHTML = "<strong>Status:</strong> GPS Denied";
            }
        );
    } else {
        alert("Your browser does not support Geolocation.");
    }
}