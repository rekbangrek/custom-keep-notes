# Technical Design Document: Notes Web Application (Keep Clone)

## 1. Frontend Framework & State Management

### 1.1 State Management Recommendation: Zustand
For a "Keep Clone", the state primarily consists of a list of notes, UI states (like modal open/closed, current active tag), and search filters.
**Recommendation:** We recommend **Zustand** over Redux or pure React Context.
- **Why Zustand?** It provides a minimalistic, fast, and scalable bare-bones state management solution without the boilerplate of Redux. Unlike React Context, Zustand does not trigger unnecessary re-renders across the entire component tree when a localized piece of state changes, which is critical for meeting our strict sub-100ms response time requirement.

### 1.2 Component Hierarchy

```text
App (Root)
 ├── ThemeProvider (Material-UI)
 ├── TopAppBar
 │    ├── SearchInput
 │    └── SidebarToggle
 ├── SidebarDrawer
 │    └── NavigationList (Notes, Reminders, Labels, Archive)
 └── MainLayout
      ├── NoteInputForm (Create new note)
      │    ├── RichTextEditor
      │    └── ActionToolbar (ColorPicker, AddLabel, etc.)
      ├── PinnedNotesGrid
      │    └── NoteCard (Mapped components)
      ├── GeneralNotesGrid
      │    └── NoteCard (Mapped components)
      └── NoteEditModal (Dialog)
           └── NoteEditorForm
```

### 1.3 Prop Interfaces (TypeScript)

```typescript
// Core Note Entity
interface Note {
  id: string;
  title: string;
  content: string; // HTML string from Rich Text Editor
  isPinned: boolean;
  isArchived: boolean;
  color: string; // Hex code
  tags: string[];
  reminderAt?: string; // ISO Date string
  createdAt: string; // ISO Date string
  updatedAt: string; // ISO Date string
  type: 'text' | 'checklist';
  checklistItems?: ChecklistItem[];
}

interface ChecklistItem {
  id: string;
  text: string;
  isCompleted: boolean;
}

// Component Props
interface NoteCardProps {
  note: Note;
  onClick: (note: Note) => void;
  onTogglePin: (id: string) => void;
}

interface NoteEditModalProps {
  isOpen: boolean;
  note: Note | null;
  onClose: () => void;
  onSave: (updatedNote: Note) => void;
}
```

## 2. Database Schema & Storage

### 2.1 Current Implementation: LocalStorage (JSON Structure)
Data will be stored under a single key in `localStorage`, e.g., `keep_notes_data`.

```json
[
  {
    "id": "uuid-1234",
    "title": "Grocery List",
    "content": "<ul><li>Milk</li><li>Eggs</li></ul>",
    "isPinned": true,
    "isArchived": false,
    "color": "#ffffff",
    "tags": ["Shopping", "Home"],
    "type": "text",
    "createdAt": "2023-10-27T10:00:00Z",
    "updatedAt": "2023-10-27T10:05:00Z"
  }
]
```

### 2.2 Future Implementation: Relational Schema (SQL)
If migrating to PostgreSQL or MySQL, the schema would be normalized:

**Table: `Notes`**
- `id` (UUID, Primary Key)
- `title` (VARCHAR)
- `content` (TEXT)
- `is_pinned` (BOOLEAN)
- `is_archived` (BOOLEAN)
- `color` (VARCHAR(7))
- `type` (VARCHAR(20))
- `reminder_at` (TIMESTAMP, Nullable)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

**Table: `Tags`**
- `id` (UUID, Primary Key)
- `name` (VARCHAR)

**Table: `Note_Tags` (Join Table)**
- `note_id` (UUID, Foreign Key)
- `tag_id` (UUID, Foreign Key)

**Table: `Checklist_Items`**
- `id` (UUID, Primary Key)
- `note_id` (UUID, Foreign Key)
- `text` (VARCHAR)
- `is_completed` (BOOLEAN)

### 2.3 Future Implementation: NoSQL Schema (MongoDB)
If migrating to a document database like MongoDB, the structure maps almost perfectly to our JSON structure. Since tags and checklist items belong directly to a note and are rarely queried independently in this app's context, they are embedded.

**Collection: `notes`**
```json
{
  "_id": ObjectId("..."),
  "title": "Grocery List",
  "content": "...",
  "isPinned": true,
  "isArchived": false,
  "color": "#ffffff",
  "tags": ["Shopping", "Home"], // Embedded strings
  "checklistItems": [           // Embedded documents
     { "text": "Milk", "isCompleted": false }
  ],
  "createdAt": ISODate("2023-10-27T10:00:00Z"),
  "updatedAt": ISODate("2023-10-27T10:00:00Z")
}
```

## 3. Service Interactions & Data Flow

To ensure the application is future-proof, UI components will never interact with `localStorage` directly. They will interact with a Repository Interface.

### 3.1 Data Access Layer Interfaces

```typescript
export interface INoteRepository {
  getAllNotes(): Promise<Note[]>;
  getNoteById(id: string): Promise<Note | null>;
  createNote(note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Promise<Note>;
  updateNote(id: string, updates: Partial<Note>): Promise<Note>;
  deleteNote(id: string): Promise<void>;
}

// Current Implementation
export class LocalStorageNoteRepository implements INoteRepository {
  // Implements the interface using localStorage API
}

// Future Implementation
export class ApiNoteRepository implements INoteRepository {
  // Implements the interface using fetch() or axios to a REST endpoint
}
```

### 3.2 Data Flow Diagram (Creating a Note)

The following Mermaid diagram illustrates the flow of data when a user creates a new note.

```mermaid
sequenceDiagram
    actor User
    participant UI as NoteInput Component
    participant Store as Zustand State Store
    participant Repo as INoteRepository (LocalStorage)

    User->>UI: Types title and content, clicks outside
    UI->>Store: addNote(noteData)
    Store->>UI: Optimistic UI Update (Renders Note)
    Store->>Repo: createNote(noteData)
    Repo-->>Store: Returns saved Note (with ID)
    Store->>Store: Update internal state with final ID/timestamps
    Store-->>UI: State updated (invisible to user)
```

### 3.3 Data Flow Diagram (Fetching Notes on Load)

```mermaid
sequenceDiagram
    participant App as App Initialization
    participant Store as Zustand State Store
    participant Repo as INoteRepository (LocalStorage)
    participant UI as NoteGrid Component

    App->>Store: initializeStore()
    Store->>Repo: getAllNotes()
    Repo-->>Store: Returns Note[] from localStorage
    Store->>Store: Set state.notes
    Store-->>UI: Triggers re-render with notes data
    UI-->>User: Displays notes to user
```
