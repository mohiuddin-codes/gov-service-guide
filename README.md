# Government Service Guide (সরকারি সেবার গাইড)

A Bangla guide to Bangladesh government services, with an AI assistant that answers questions in Bangla.

**Live demo:** https://mohiuddin-codes.github.io/gov-service-guide/

## Features

- 6 services: birth registration, NID, e-passport, driving license, land khatian (e-porcha) and land mutation (namjari)
- Steps, required documents, fees and official portal links for each service
- Search across all services
- AI chat that answers in Bangla using the guide's own data
- Responsive layout that works on mobile

## How the AI chat works

Browser → Cloudflare Worker → Gemini API → answer

The page sends the question and the service data from `data.js` to a Cloudflare Worker. The Worker holds the API key (it is never exposed in the page code) and asks the Gemini API to answer only from the given data. If the data has no answer, the assistant says to check the official website.

## Tech stack

- HTML, CSS, vanilla JavaScript
- Cloudflare Workers (backend proxy)
- Google Gemini API (free tier)
- GitHub Pages (hosting)

## Run locally

Open `index.html` in a browser. The AI chat works only on the live site, because the Worker accepts requests from the GitHub Pages domain only.

## Add a new service

Add a new object to the `services` list in `data.js`. No other file needs to change.

## Disclaimer

Rules and fees can change. Always confirm on the official `.gov.bd` websites before applying. Fees for some services are not listed yet.
