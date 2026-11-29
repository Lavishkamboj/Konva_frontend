# Mini Design Canvas — Frontend

A simple interactive 2D design editor built with React and React Konva as part of the Glazia / Windoors Full Stack Developer Internship technical assignment. Users can create and edit graphical designs and save them to MongoDB through a separate Express backend.

## Features

- Add rectangles, circles and text elements.
- Select, drag, resize, rotate and delete individual elements.
- Deselect elements by clicking an empty area of the canvas.
- Edit position, dimensions, radius, rotation, fill colour, text and font size through a properties panel.
- Synchronize canvas changes with the properties panel, including live drag and transformation updates.
- Create named designs, save them, list saved designs, reopen and edit them, or delete them.
- Display loading, success and error messages during canvas management operations.

## Technology Stack

- React.js and Vite
- Konva.js and React Konva
- JavaScript (ES modules)
- Inline CSS
- Fetch API for backend communication

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Toolbar.jsx
│   └── PropertiesPanel.jsx
├── canvas/
│   ├── Canvas.jsx
│   └── ShapeRenderer.jsx
├── pages/
│   └── Editor.jsx
├── utils/
│   └── createShape.js
├── App.jsx
└── main.jsx
```

## Local Setup

### Prerequisites

- Node.js and npm (use a supported Node.js version compatible with the project's Vite version)
- The separate Mini Design Canvas backend running locally

### Installation

1. Clone or download this frontend repository and open its root directory in a terminal.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the backend separately. By default, the frontend expects the backend API at `http://localhost:5000/api/canvases`.

   If the backend uses a different address, update the `API` constant inside `src/components/Navbar.jsx`.

4. Start the frontend:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed by Vite (normally `http://localhost:5173`). If Vite uses a different port, configure the backend's `FRONTEND_URL` accordingly.

To create a production build:

```bash
npm run build
```

## How the Application Works

`Editor.jsx` is the parent component and maintains the shared `shapes`, `selectedId` and `transformPreview` states. Shapes are stored as JavaScript objects rather than screenshots or Konva instances.

| File | Responsibility |
| --- | --- |
| `Editor.jsx` | Holds shape state and handles adding, updating and deleting shapes. |
| `createShape.js` | Generates a shape object with a unique ID and default properties. |
| `Toolbar.jsx` | Provides buttons for creating and deleting shapes. |
| `Canvas.jsx` | Renders the Konva Stage and Layer, handles deselection and attaches a Transformer to the selected node. |
| `ShapeRenderer.jsx` | Renders the appropriate Konva shape and handles drag and transformation events. |
| `PropertiesPanel.jsx` | Displays and edits the selected shape using controlled HTML inputs. |
| `Navbar.jsx` | Manages canvas names, saved canvas IDs, API requests and canvas management controls. |

### State Management and Transformations

The toolbar adds objects to the shared `shapes` array. `Canvas.jsx` iterates through that array and `ShapeRenderer.jsx` renders the correct Konva component for each object. Updates to shape properties flow through `Editor.jsx`, keeping the canvas and properties panel synchronized.

A single Konva Transformer is attached to the selected node using React refs and an effect. Konva changes a node's scale during resizing. The application uses those scale values to calculate the effective width, height, radius or font size.

During transformations, `transformPreview` supplies temporary values to the properties panel without changing the base dimensions and causing double scaling. When the transformation ends, the final properties are committed to `shapes` and the node scale is reset to 1.

### Saving and Opening Designs

The navbar communicates with the backend using `fetch()`:

- The first save sends the design name and shapes array with a POST request. The returned MongoDB `_id` identifies the saved design.
- Subsequent saves use PUT with that ID to update the existing document.
- Opening a design retrieves its stored shapes and replaces the editor's state, allowing React Konva to render it again.
- Creating a new design clears local state. The design is persisted when Save is clicked.
- Deleting a saved canvas removes its database document and clears the editor after success.

## Backend API

Base URL: `http://localhost:5000/api/canvases`

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/canvases` | Create a new canvas |
| GET | `/api/canvases` | List saved canvases |
| GET | `/api/canvases/:id` | Retrieve a saved canvas |
| PUT | `/api/canvases/:id` | Update a saved canvas |
| DELETE | `/api/canvases/:id` | Delete a saved canvas |

See the separate backend repository for request examples, validation rules and server setup instructions.

## Manual Testing

- Create a named canvas and add all three supported shape types.
- Drag, resize, rotate and edit their properties; verify that the panel and canvas remain synchronized.
- Save the design, refresh the page and reopen it. Verify that all saved properties are restored.
- Modify and save the same design again; verify that it updates rather than creating a duplicate.
- Create a second design and switch between saved designs.
- Delete a saved design and check that it no longer appears in the list.
- Stop the backend and verify that an API error message is displayed.

## Known Limitations

- The drawing area uses a fixed desktop-oriented canvas size of 700 × 500 pixels.
- Saving is manual; there is no automatic saving or detailed unsaved-change tracking.
- Authentication and per-user access control are not implemented.
- Optional features such as undo/redo, grid snapping, layer management, zoom/pan and PNG export are outside the current implementation.
- Numeric property inputs reject temporary empty or invalid values.

