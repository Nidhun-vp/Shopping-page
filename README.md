# React + Vite


# Shopping Page – React E-Commerce Site

A modern E-Commerce web app built using React.js and the FakeStore API, allowing users to browse, view, add, edit, and delete products.
This project also includes a custom product form for adding your own products that appear instantly on the homepage.

-Features

✅ Fetches real products using FakeStore API
✅ View detailed product information
✅ Add new products dynamically (stored locally)
✅ Edit and delete custom-added products
✅ Clean and responsive UI
✅ Implemented with React Router for navigation

-Tech Stack

Frontend: React.js, HTML5, CSS3

Routing: React Router DOM

API: FakeStore API

State Management: useState, useEffect hooks

Data Storage: LocalStorage (for added products)

📁 Folder Structure
Shopping-page/
├── src/
│   ├── ApiService/
│   │   └── api.jsx
│   ├── components/
│   │   ├── Header/
│   │   │   └── Header.jsx
│   │   ├── Home/
│   │   │   └── Home.jsx
│   │   ├── ProductDetails/
│   │   │   └── ProductDetails.jsx
│   │   ├── Footer/
│   │   │   └── Footer.jsx
│   │   └── AddProduct/
│   │       └── AddProduct.jsx
│   ├── layout/
│   │   └── RoutesLayout.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
└── README.md

-Installation & Setup
# Clone the repository
git clone https://github.com/Nidhun-vp/Shopping-page.git

# Navigate into the project directory
cd Shopping-page

# Install dependencies
npm install

# Start the development server
npm run dev
