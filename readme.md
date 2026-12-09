# Pokedex Web App

An interactive web application that allows you to browse, search, and discover Pokémon in real-time using the **public PokéAPI**. It is a great project for learning **DOM manipulation**, **asynchronous** fetch requests, and **dynamic data rendering**.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Troubleshooting](#troubleshooting)

## Features

- Card Display: Fetches and displays the first 20 Pokémon with their image, ID, name, and type (colors and icons).

- Live Search: Filters Pokémon by name (search triggers after typing at least 3 characters).

- Pagination: A "Getting-more-data" button allows you to load the next batch of 20 Pokémon.

- Detail Modal: Click on a Pokémon's image to open a popup (dialog) containing:
  - About tab: Height, weight, and abilities.
  - Base Stats: A horizontal bar chart generated with Chart.js.
  - Evolution: The full evolution chain.
  - Shiny: The Pokémon's shiny (alternate color) image.

- Navigation: "Previous" and "Next" arrows directly inside the popup to switch between Pokémon without closing it.

- Responsive Design: Adapts smoothly to mobile phones, tablets, and large screens.

- Animations: Card zoom effect on hover and a custom loading spinner.

## Prerequisites

- You don't need to install heavy software to run this project. You just need:

- A modern web browser (Chrome, Firefox, Edge...).

- A code editor (like Visual Studio Code).

- The Live Server extension (in VS Code) to run the project safely (prevents CORS issues).

## Installation

1. Clone the project:

`bash git clone https://github.com/your-username/pokedex.git` 2. Open the folder in Visual Studio Code.

3. Start the local server:
   - Right-click on the index.html file.

   - Select "Open with Live Server" (or click "Go Live" in the bottom right corner of VS Code).

4. Your browser should automatically open at http://127.0.0.1:5500/index.html.
   - (Important: If you just double-click index.html to open it, the API requests will likely be blocked by browser security rules, resulting in CORS errors).

## Usage

1. Browse: Scroll to view the Pokémon. Click "Getting-more-data" to load more.

2. Search: Type at least 3 letters (e.g., pika) in the search bar at the top. If you clear it, the full list will reappear.

3. View Details: Click on a Pokémon's image. A popup will open.

4. Explore the Popup:
   -Click the tabs (About, Base Stats, Evolution, Shiny) to switch content.

   -Use the ❮ and ❯ arrows to view the previous or next Pokémon.

   -Click the ✖ button or outside the box to close it.

## Project Structure

Here is how the code is organized:

```
📁 Pokedex/
│
├── 📁 assets/                    # Contains images, icons, and logos
│
├── 📁 fetchDataFromApi/          # API data fetching logic
│   ├── 📄 cardViewPokemon.js     # Function that generates the HTML for the Pokémon cards
│   └── 📄 loadPokemonData.js     # Fetch requests and API data loading
│
├── 📁 script/                    # Main scripts and popup management
│   ├── 📁 dialogScript/          # Dedicated folder for the dialog box
│   │   └── 📄 dialogBoxTemplate.js # HTML template for the popup (About, Stats, etc.)
│   ├── 📄 index.html             # The main page of the website
│   └── 📄 script.js              # Initialization script and general functions
│
├── 📁 style/                     # All CSS files
│   ├── 📁 dialogCss/             # Popup-specific styles
│   │   └── 📄 dialogbox.css
│   ├── 📁 InfoPoke/              # Styles for charts and info tables
│   ├── 📁 responsiveDesign/      # Media queries for phones and tablets
│   │   └── 📄 responsive.css
│   ├── 📄 searchInput.css        # Search bar styles
│   └── 📄 style.css              # Global styles (Header, Body, Cards)
│
├── 📁 suche-area/                # Search area folder
│   ├── 📄 poke-info.js           # Utility functions (stats, height, weight formatting)
│   └── 📄 suchepokemeon.js       # Search bar filtering logic
│
├── 📄 .gitignore                 # Files ignored by Git
└── 📄 readme.md                  # Project documentation
```

## Troubleshooting

**Problem:** The Pokémon are not loading, and the page is stuck.

**Solution:** Check your internet connection. Open your browser's console (F12 -> Console tab). If you see a CORS or Failed to fetch error, you opened the file without Live Server. Please restart it using Live Server.

**Problem:** The Base Stats chart is empty or invisible.

**Solution:** This is usually a sizing issue. Make sure the .chart-container in your CSS has a defined height (e.g., height: 250px). Also, check that the Chart.js library is properly loaded in the <head> of your index.html.

**Problem:** The search doesn't find my Pokémon.

**Solution:** Remember that the search only activates after typing at least 3 characters. Also, double-check your spelling (e.g., type char to find charmander).

**Problem:** The Shiny image or Evolution tab doesn't load.

**Solution:** Check the console **(F12)** for errors. The PokéAPI can sometimes be slow. Make sure you have await before your fetch calls in the prepareDialogData function.
