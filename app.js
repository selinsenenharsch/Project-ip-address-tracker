const map = L.map('map').setView([34.04915, -118.09462], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const customIcon = L.icon({
  iconUrl: './images/icon-location.svg',
  iconSize: [46, 56],    
  iconAnchor: [23, 56] // Which point of the icon sits on the exact coordinate
});

// Dropping the marker
const marker = L.marker([34.04915, -118.09462], { icon: customIcon }).addTo(map);

