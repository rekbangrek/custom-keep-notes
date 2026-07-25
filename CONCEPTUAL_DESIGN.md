# Conceptual Design: Notes Web Application (Keep Clone)

## 1. High-Level Architecture

The application will be built as a Client-Side Single Page Application (SPA). To meet the high performance metrics (sub 1.5s load, 2s TTI) defined in the SRS and to ensure future scalability, the architecture is divided into three primary layers:

### 1.1 The Presentation Layer (UI)
Responsible for rendering the user interface, managing local component state (like modal visibility), and capturing user interactions. It will heavily rely on highly optimized, responsive UI components.

### 1.2 The State Management Layer
Responsible for holding the global state of the application (e.g., the current list of notes, search queries, active tags). This layer ensures that when a note is updated, all relevant parts of the UI reflect the change instantaneously (sub 100ms response time requirement).

### 1.3 The Data Access Layer (Repository Pattern)
Since the application currently relies on client-side storage but requires future-proofing, data operations will be abstracted behind a repository interface.
- **Current Implementation:** A `LocalStorageService` that serializes/deserializes note objects to/from the browser's `localStorage`.
- **Future Implementation:** Can easily be swapped out with an `ApiDataService` that uses `fetch` or `axios` to communicate with a REST or GraphQL backend, without altering the UI or State layers.

## 2. Technology Choices

Based on the requirements for performance, modern UI, and maintainability, the following tech stack has been selected:

- **Core Framework:** **React** built with **Vite**. Vite provides lightning-fast Hot Module Replacement (HMR) for development and highly optimized rollup builds for production, helping to meet the stringent load time requirements.
- **Styling & UI Library:** **Material-UI (MUI)**. MUI provides robust, accessible, and responsive pre-built components (Cards, Dialogs, Drawers) that align perfectly with the "Google Keep" aesthetic.
- **Local Storage:** **localStorage API**. Due to the current scope avoiding user authentication, `localStorage` provides a synchronous, easy-to-implement solution for persisting the JSON representations of notes.
- **Rich Text Editor:** A lightweight React-compatible rich text editor (e.g., `react-quill` or `tiptap`) will be integrated into the note creation/editing flow.

## 3. Main Components

The user interface will be composed of the following high-level components:

- **AppShell / Layout:** The main container ensuring a responsive grid. It handles the dynamic resizing between mobile and desktop views.
- **TopAppBar:** Contains the global Search bar (which filters state in real-time), application title, and toggle for the Sidebar.
- **Sidebar (Drawer):** Provides navigation between "Notes", "Reminders", "Labels/Tags", and "Archive".
- **NoteInput / CreateNoteArea:** A prominent input area at the top of the main view. When clicked, it expands to reveal rich text options, color selection, and the ability to add checklists.
- **NoteGrid (Masonry Layout):** The primary view displaying notes. It uses a responsive masonry layout to compactly display notes of varying heights.
- **NoteCard:** The individual representation of a note. It displays the title, preview content, pinned status, tags, and action buttons (color, archive, delete) on hover.
- **NoteModal (Dialog):** An overlay/modal that appears when a user clicks on an existing `NoteCard`. It provides the full rich text editing experience and seamlessly saves changes to the State Layer upon closing.

## 4. User Flow

The application focuses on a seamless, single-page experience minimizing context switching.

1. **Initial Load:** The user navigates to the app. The Data Access Layer retrieves all stored notes from `localStorage` and populates the State Management Layer.
2. **Browsing:** The user sees a masonry grid of their notes. They can use the TopAppBar to search, instantly filtering the visible `NoteCard`s.
3. **Creating a Note:**
   - The user clicks the `NoteInput` area.
   - The area expands into a quick-edit form.
   - The user types their note, optionally selecting a color or adding tags.
   - Upon clicking outside the area or clicking "Close", the note is dispatched to the State Layer and persisted via the Data Access Layer.
4. **Editing a Note:**
   - The user clicks an existing `NoteCard`.
   - A `NoteModal` opens in an overlay, darkening the background.
   - The user edits the note (modifying text, toggling checklist items, changing colors).
   - Changes are reflected immediately. Closing the modal persists the updates.
5. **Organizing:**
   - The user can drag and drop notes to rearrange them (optional enhancement) or click the "Pin" icon to move a note to a dedicated "Pinned" section at the top of the `NoteGrid`.
   - Using the Sidebar, the user can switch views to see only Archived notes or notes matching a specific Tag.
