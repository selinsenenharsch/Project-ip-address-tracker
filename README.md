# IP Address Tracker
A responsive web application that detects a user's public IP address on initial load and allows searching for any IPv4 address or domain name to view its geolocation details, timezone, ISP, and interactive map pin.

## Live Demo
- **Live Site:** [View Live Demo on GitHub Pages](https://selinsenenharsch.github.io/Project-ip-address-tracker/)

## Screenshot
![IP Address Tracker Desktop Preview](./images/screenshot.png)

## Features
- **Automatic IP Detection:** Fetches and displays the visitor's own IP address, city/region, timezone, ISP, and coordinates on page load.
- **IP & Domain Search:** Validates user input using regular expressions to query either `&ipAddress=` or `&domain=` dynamically via the IPify API.
- **Interactive Map:** Renders full bleed OpenStreetMap tiles via LeafletJS with a custom SVG location marker that pans smoothly to searched coordinates.
- **Accessible & Responsive UI:** Built mobile-first with semantic HTML5 (`<header>`, `<main>`, `<section>`), ARIA labels, `aria-live` status announcements, and fluid layouts from 320px mobile screens to 1440px+ desktops.

## Built With
- Semantic HTML5
- CSS3 (Flexbox, responsive media queries, mobile-first workflow)
- Vanilla JavaScript (ES6+, `async/await`, `fetch`, Regular Expressions)
- [IP Geolocation API by IPify](https://geo.ipify.org/)
- [LeafletJS](https://leafletjs.com/) & OpenStreetMap

## Local Setup
1. Clone the repository:
   ```bash
   git clone [https://github.com/selinsenenharsch/Project-ip-address-tracker.git](https://github.com/selinsenenharsch/Project-ip-address-tracker.git)

# Project Reflection

## Development Process
Building the IP Address Tracker was my first time combining a third party mapping library with a live geolocation API, so I approached it step by step. I started with semantic HTML5 and mobile first CSS, then added the LeafletJS map and custom pin, and finally connected the IPify Geolocation API. Working in small, incremental commits made it much easier to test each layer and see my progress as each feature came to life on screen.

## Challenges & Solutions
Integrating the API required careful reading, searching, and testing. Because IPify uses different query parameters for IP addresses (`&ipAddress=`) and domain names (`&domain=`)—and omits both on initial load—I wrote regular expression checks to validate user input before sending a `fetch()` request. I also added `try/catch` error handling and `aria-live` messages so invalid inputs or blocked requests fail gracefully.

On the layout side, positioning the white results card cleanly across the boundary between the header and the Leaflet map took experimentation. Setting a fixed header height with a high `z-index` kept the card floating above the map tiles. I also spent time researching how to secure my API key while I realized a free client side key has minimal risk for this static project, learning about domain restrictions was valuable practice.

## Potential Improvements
Completing my first live deployment on GitHub Pages was straightforward and rewarding. In future versions, I would like to add a serverless proxy function to keep API keys completely hidden on the server, support IPv6 addresses, and save recent searches in `localStorage`.   