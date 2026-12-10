# S Khushal - Portfolio Website

This is a personal portfolio website built with React, Vite, and Tailwind CSS, featuring a "TVA / Retro Tech" aesthetic.

## Features
- **Retro Tech Design**: Warm beige and dark charcoal themes with orange accents.
- **Dark Mode**: Fully supported with a toggle.
- **Animations**: Smooth scroll reveal and entry animations.
- **Responsive**: Mobile-friendly layout with a floating navbar.

## Prerequisites
- Node.js (v16 or higher) installed on your machine.

## How to Run Locally

1.  **Navigate to the project directory**:
    Open your terminal/command prompt and `cd` into this folder.

2.  **Install Dependencies** (First time only):
    ```bash
    npm install
    ```

3.  **Start Development Server**:
    This will start the local server with hot-reloading.
    ```bash
    npm run dev
    ```
    Open the link shown in the terminal (usually `http://localhost:5173`) in your browser.

## Building for Production

To create an optimized build for deployment:

1.  **Build**:
    ```bash
    npm run build
    ```
    This creates a `dist` folder with the production files.

2.  **Preview Build**:
    To test the production build locally:
    ```bash
    npm run preview
    ```

## Project Structure
- `src/components`: Reusable UI components (Hero, Navbar, etc.).
- `src/index.css`: Global styles and Tailwind directives.
- `tailwind.config.js`: Theme configuration (colors, fonts).
