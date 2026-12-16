const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const errorMsg = document.getElementById('error-msg');

const ipText = document.getElementById('ip-text');
const locationText = document.getElementById('location-text');
const timezoneText = document.getElementById('timezone-text');
const ispText = document.getElementById('isp-text');

const API_KEY = 'at_akeFIfaaJ7ttkZdJ5fZmvlfTwVMtZ';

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

let marker = L.marker([34.04915, -118.09462], { icon: customIcon }).addTo(map);

function updateUI(data) {
  ipText.textContent = data.ip || 'N/A';
  locationText.textContent = `${data.location.city}, ${data.location.region} ${data.location.postalCode}`.trim();
  timezoneText.textContent = `UTC ${data.location.timezone}`;
  ispText.textContent = data.isp || 'Unknown ISP';

  const lat = data.location.lat;
  const lng = data.location.lng;

  map.setView([lat, lng], 13);
  marker.setLatLng([lat, lng]);
}

// Fetch geolocation data from IPify
async function fetchIPData(query = '') {

  errorMsg.textContent = '';

  let url = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}`;

  // Regex patterns to check if input is an IPv4 address or a domain name
  const ipv4Regex = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
  const domainRegex = /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (query !== '') {
    if (ipv4Regex.test(query)) {
      url += `&ipAddress=${encodeURIComponent(query)}`;
    } else if (domainRegex.test(query)) {
      url += `&domain=${encodeURIComponent(query)}`;
    } else {
      errorMsg.textContent = 'Please enter a valid IPv4 address (e.g., 8.8.8.8) or domain (e.g., google.com).';
      return; 
    }
  }

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Could not find location data for that IP or domain.');
    }

    const data = await response.json();
    console.log('IPify Response:', data); 
    updateUI(data);
  } catch (error) {
    console.error('Fetch error:', error);
    errorMsg.textContent = error.message || 'Unable to load IP data. Check your connection or disable ad-blockers.';
  }
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault(); 
  const userQuery = searchInput.value.trim();

  if (!userQuery) {
    errorMsg.textContent = 'Please enter an IP address or domain before searching.';
    return;
  }

  fetchIPData(userQuery);
});

fetchIPData();