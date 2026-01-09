# Aadha – Deals & Price Research Module

## Overview

This project is a simple deals and price research module where users can search for a product using a keyword or product link and view prices from multiple e-commerce platforms.

## Tech Stack

- Frontend: Next.js
- Backend: NestJS
- API Communication: REST

## Architecture

User → Next.js UI → NestJS API → Price Aggregation Logic → Response

## Flow

1. User enters a product keyword or link
2. Frontend sends request to backend
3. Backend processes request and fetches pricing data
4. Results are returned and displayed

## Implementation Note

Due to anti-bot and legal restrictions on scraping major e-commerce websites, this project uses simulated/mock data to demonstrate the approach and architecture.

## Limitations

- Real-time scraping is not implemented
- Prices are static mock values
- No authentication layer

## Future Improvements

- Headless browser scraping (Puppeteer/Playwright)
- Caching & rate limiting
- Affiliate integration
- Advanced price comparison UI

## Setup

### Backend (NestJS)

1. cd aadha-backend
2. npm install
3. npm run start:dev

Runs on http://localhost:3001

### Frontend (Next.js)

1. cd aadha-frontend
2. npm install
3. npm run dev

Runs on http://localhost:3000

## Usage

1. Start both backend and frontend.
2. In the frontend, enter a product keyword (e.g., "iPhone 14").
3. Click Search.
4. View prices from Amazon, Flipkart, Meesho.

## Submission

- Source code: Public GitHub repository
- Demo video: Loom / YouTube / Google Drive
- README: This file