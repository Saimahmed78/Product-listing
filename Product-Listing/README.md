# Random Products Listing

A React-based product listing app that fetches random products from an API and displays them in a clean, responsive grid — built to practice component architecture, state management, and hooks.



##  Features

- Responsive product grid with thumbnail images
- Displays product title, description, category, brand, price, and stock
- Additional product image gallery per card
- Loading and error states with user feedback
- Clean minimal UI with card-based layout



## Tech Stack

- **React.js** — `useState`, `useEffect`
- **Vanilla CSS-in-JS** — inline styles with a centralized `styles` object
- **FreeAPI** — public random products API



## Getting Started

```bash
# Clone the repository
git clone https://github.com/Saimahmed78/Random-Products-Listing.git

# Navigate into the project
cd Random-Products-Listing

# Install dependencies
npm install

# Start the development server
npm run dev
```



##  API

Data is fetched from:

```
GET https://api.freeapi.app/api/v1/public/randomproducts
```

No API key required.



## Project Structure

```
src/
├── App.jsx        # Main component — fetches data, renders product grid
├── main.jsx       # React entry point
└── assets/        # Static assets
```



## Concepts Practiced

- `useEffect` for data fetching with `AbortController` cleanup
- `useState` for managing loading, error, and data states
- Conditional rendering for loading, error, and empty states
- Dynamic image galleries per product card
- CSS-in-JS styling with a centralized styles object



##  Preview

> Minimal light UI with a responsive product grid, per-card image galleries, pricing, category tags, and stock info.

![Preview]()

## 👤 Author

**Saim Ahmed**  
BS Software Engineering — Riphah International University, Faisalabad

<br/>

[![GitHub](https://img.shields.io/badge/GitHub-Saimahmed78-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Saimahmed78)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Saim%20Ahmed-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/saim-ahmed-722b802ba/)