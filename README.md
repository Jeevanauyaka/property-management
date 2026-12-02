# Property Management (React + Vite)

Converted from `fashion.zip`. Same stack: React, React Router, Redux Toolkit, Axios.
Data is stored in the browser (localStorage), so no backend is needed to run it.

## Run

```
npm install
npm run dev
```

Open http://localhost:5173

## Demo logins

| Role  | Email                | Password |
|-------|----------------------|----------|
| Admin | admin@property.com   | admin123 |
| User  | user@property.com    | user123  |

You can also register a new user (stored in localStorage).

## Features

- Login, register, logout (admin and user roles), protected routes
- Property listings with 12 sample properties (apartments, villas, plots, commercial, PG)
- Admin: add, edit and delete properties
- Search by name, locality, city, builder or type
- Filters: category, buy/rent, budget (separate bands for sale and rent), and sorting by rating, price or area
- Saved properties (Redux, kept in localStorage)
- Site visits: book a date and time slot on a property page, view or cancel your visits; admins see all visits and can mark them completed

## What changed from the fashion store

| Fashion store          | Property management                          |
|------------------------|----------------------------------------------|
| Products               | Properties (`src/data/Properties.js`)        |
| Category / budget      | Property type, buy/rent, sale and rent budgets |
| Wishlist               | Saved properties                             |
| Cart, checkout, orders | Removed; replaced by Site Visits             |

## Notes

- Sample data lives in `src/data/Properties.js`. Admin edits are saved in the browser under the `properties` key. To reset, clear site data for localhost.
- Passwords are stored in plain text in localStorage. This is for learning only.
- Property photos are Unsplash links; a placeholder is shown if one fails to load.
- Deploy: `npm run build`, then upload `dist` to Netlify (`public/_redirects` is already included).
