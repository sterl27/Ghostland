# Song Analysis Report - Sad Sad City

A visually immersive, dark-themed web application designed to present a song analysis report for "Sad Sad City" by Ghostland Observatory. This project recreates a modern, AI-generated insight interface with a cyberpunk aesthetic.

## Features

- **Immersive Design**: Dark mode UI with neon purple accents, glassmorphism effects, and atmospheric background imagery.
- **Responsive Layout**: Adapts seamlessly from desktop to mobile screens using a CSS grid and Flexbox.
- **Interactive Animations**: Smooth entrance animations for text and cards using `motion` (formerly Framer Motion).
- **Componentized Structure**: built with React for modularity and reusability.

## Tech Stack

- **Framework**: React (Vite)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion)
- **Language**: TypeScript

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```

3.  **Build for Production**
    ```bash
    npm run build
    ```

## Project Structure

- `/src/app/App.tsx`: Main application entry point.
- `/src/app/components/SongAnalysis.tsx`: The core component containing the layout, cards, and styling logic.
- `/src/styles`: Contains global styles and theme definitions.
