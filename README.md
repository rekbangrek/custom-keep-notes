# Keep Notes App

A simple, fast, and responsive Notes Web Application (a Google Keep clone) built with React and TypeScript.

## Project Overview

This project is a standalone web application designed for creating, editing, and managing notes quickly and efficiently. It supports features like rich text editing, color-coding, pinning, archiving, labels, and checklists. Data is stored locally in the browser's `localStorage`, providing a fast, single-page experience without the need for user authentication.

For detailed information about requirements and architecture, see the following design documents:
- [Software Requirements Specification (SRS)](SRS.md)
- [Conceptual Design](CONCEPTUAL_DESIGN.md)
- [Technical Design Document](TECHNICAL_DESIGN.md)

## Tech Stack

- **Frontend Framework:** React + Vite
- **Language:** TypeScript
- **Styling/UI:** Material-UI (MUI) *(To be integrated)*
- **State Management:** Zustand *(To be integrated)*
- **Storage:** LocalStorage (Repository Pattern)
- **Package Manager:** NPM

## Getting Started

### Running Locally

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

### Running with Docker

You can easily run this application in an isolated Docker container.

1. Build the Docker image:
   ```bash
   docker build -t keep-notes-app .
   ```
2. Run the Docker container:
   ```bash
   docker run -p 5173:5173 keep-notes-app
   ```
3. Open your browser and navigate to `http://localhost:5173`.

