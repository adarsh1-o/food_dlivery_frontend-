# Food Delivery Frontend - React + Vite + Tailwind

## Prerequisites
- Node.js 18+

## Setup
```
npm install
```

## Run
```
npm run dev
```
App: http://localhost:5173

## Backend Connection
Update vite.config.js or .env:
```
VITE_API_BASE_URL=http://localhost:8080/api
```

## Features
- Register/Login with JWT
- Enter macros -> Get recommendations
- Order meals directly (saved to DB)
- View orders

Protected routes require login.
