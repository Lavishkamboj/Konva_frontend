import { useState } from "react";

function Navbar({
  shapes,
  setShapes,
  setSelectedId,
  setTransformPreview
}) {

  const API = "https://konva-backend-81ia.onrender.com/api/canvases";

  const [name, setName] = useState("Untitled");
  const [canvasId, setCanvasId] = useState(null);
  const [savedCanvases, setSavedCanvases] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");


  // CREATE NEW EMPTY CANVAS

  function newCanvas() {

    if (!confirm("Start a new canvas? Unsaved changes will be lost.")) {
      return;
    }

    setName("Untitled");
    setCanvasId(null);
    setShapes([]);
    setSelectedId(null);
    setTransformPreview(null);
    setSavedCanvases(null);
    setMessage("");

  }


  // SAVE CANVAS

  async function saveCanvas() {

    setLoading(true);

    try {

      const response = await fetch(
        canvasId ? `${API}/${canvasId}` : API,
        {
          method: canvasId ? "PUT" : "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            name: name,
            shapes: shapes
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      // Remember the ID for future updates
      setCanvasId(data._id);

      setSavedCanvases(null);

      setMessage("Canvas saved successfully");

    } catch (error) {

      setMessage("Error: " + error.message);

    } finally {

      setLoading(false);

    }

  }


  // GET LIST OF SAVED CANVASES

  async function getCanvases() {

    setLoading(true);

    try {

      const response = await fetch(API);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setSavedCanvases(data);
      setMessage("");

    } catch (error) {

      setMessage("Error: " + error.message);

    } finally {

      setLoading(false);

    }

  }


  // OPEN A SAVED CANVAS

  async function openCanvas(id) {

    if (!confirm("Open canvas? Unsaved changes will be lost.")) {
      return;
    }

    setLoading(true);

    try {

      const response = await fetch(`${API}/${id}`);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      // Restore all saved shapes in Editor.jsx
      setShapes(data.shapes);

      setName(data.name);
      setCanvasId(data._id);

      // Clear previous selection
      setSelectedId(null);
      setTransformPreview(null);
      setSavedCanvases(null);

      setMessage("Canvas opened successfully");

    } catch (error) {

      setMessage("Error: " + error.message);

    } finally {

      setLoading(false);

    }

  }


  // DELETE SAVED CANVAS

  async function deleteCanvas() {

    if (!canvasId) return;

    if (!confirm("Delete this canvas?")) return;

    setLoading(true);

    try {

      const response = await fetch(`${API}/${canvasId}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setShapes([]);
      setCanvasId(null);
      setName("Untitled");
      setSelectedId(null);
      setTransformPreview(null);
      setSavedCanvases(null);

      setMessage("Canvas deleted successfully");

    } catch (error) {

      setMessage("Error: " + error.message);

    } finally {

      setLoading(false);

    }

  }


  // INLINE CSS

  const buttonStyle = {
    padding: "10px 15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    backgroundColor: "white",
    cursor: "pointer"
  };


  return (

    <nav
      style={{
        backgroundColor: "#1e293b",
        color: "white",
        padding: "15px 25px",
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px"
      }}
    >

      <h2 style={{ margin: 0 }}>
        Design Canvas
      </h2>


      {/* Canvas name */}

      <input
        type="text"
        value={name}
        maxLength={100}
        disabled={loading}
        onChange={e => setName(e.target.value)}
        style={buttonStyle}
      />


      {/* New canvas */}

      <button
        style={buttonStyle}
        onClick={newCanvas}
        disabled={loading}
      >
        New Canvas
      </button>


      {/* Save canvas */}

      <button
        style={buttonStyle}
        onClick={saveCanvas}
        disabled={loading}
      >
        Save
      </button>


      {/* Get saved canvases */}

      <button
        style={buttonStyle}
        onClick={getCanvases}
        disabled={loading}
      >
        Open
      </button>


      {/* Display saved canvases */}

      {savedCanvases !== null && (

        <select
          style={buttonStyle}
          value=""
          disabled={loading}
          onChange={e => {
            if (e.target.value) {
              openCanvas(e.target.value);
            }
          }}
        >

          <option value="">
            {savedCanvases.length === 0
              ? "No saved canvases"
              : "Select Canvas"}
          </option>

          {savedCanvases.map(canvas => (

            <option
              key={canvas._id}
              value={canvas._id}
            >
              {canvas.name}
            </option>

          ))}

        </select>

      )}


      {/* Delete canvas */}

      <button
        style={{
          ...buttonStyle,
          color: "red"
        }}
        onClick={deleteCanvas}
        disabled={!canvasId || loading}
      >
        Delete Canvas
      </button>


      {/* Loading and error messages */}

      <span role="status" style={{ fontSize: "14px" }}>
        {loading ? "Loading..." : message}
      </span>

    </nav>

  );

}

export default Navbar;
