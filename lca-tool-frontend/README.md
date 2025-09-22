LCA Tool Frontend
This is the frontend for the Life Cycle Assessment (LCA) Sustainability Tool, built with React and Vite.

Project Structure
/
├── public/
├── src/
│   ├── components/
│   │   ├── About.css
│   │   ├── About.jsx
│   │   ├── DatasetExplorer.css
│   │   ├── DatasetExplorer.jsx
│   │   ├── Home.css
│   │   ├── Home.jsx
│   │   ├── LCADashboard.css
│   │   ├── LCADashboard.jsx
│   │   ├── Navbar.css
│   │   ├── Navbar.jsx
│   │   ├── PolicyInsights.css
│   │   ├── PolicyInsights.jsx
│   │
│   ├── data/
│   │   └── dummyData.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js

Getting Started
Follow these steps to get the development environment running.

Prerequisites
Node.js (v18 or later)

npm or yarn

Installation & Running the App
Clone the repository:

git clone <your-repo-url>
cd lca-tool-frontend

Install dependencies:

npm install

Run the development server:
This will start the application on http://localhost:5173.

npm run dev

Build for production:
This will create a dist folder with the optimized production build.

npm run build

Bash Commands Summary
# Install all project dependencies
npm install

# Start the local development server
npm run dev

# Create a production-ready build
npm run build

# Preview the production build locally
npm run preview
