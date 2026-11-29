function PropertiesPanel({ shape, updateShape }) {

  // Styling for the properties panel
  const panelStyle = {
    width: "250px",
    flexShrink: 0,
    backgroundColor: "white",
    borderLeft: "1px solid #ddd",
    padding: "20px",
    boxSizing: "border-box"
  };

  // Common styling for all input fields
  const inputStyle = {
    width: "100%",
    padding: "8px",
    marginTop: "5px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    boxSizing: "border-box"
  };


  // If no shape is selected, display this message
  if (!shape) {
    return (
      <div style={panelStyle}>
        <h3>Properties</h3>
        <p>No element selected</p>
      </div>
    );
  }


  // Updates a particular property of the selected shape
  function handleChange(property, value) {

    updateShape(shape.id, {
      [property]: value
    });

  }


  // Handles numeric inputs such as width, height and rotation
  function handleNumberChange(e, property, min) {

    // Get the input value as a number instead of a string
    const value = e.target.valueAsNumber;

    // Ignore empty or invalid numeric values
    if (!Number.isFinite(value)) return;

    // Prevent invalid dimensions such as negative width
    if (min !== undefined && value < min) return;

    // Update the property in Editor.jsx
    handleChange(property, value);

  }


  return (
    <div style={panelStyle}>

      <h3>Properties</h3>

      <p>Selected: {shape.type}</p>


      {/* X coordinate - available for all shapes */}

      <label>X Position</label>

      <input
        type="number"
        style={inputStyle}
        value={shape.x}
        onChange={e => handleNumberChange(e, "x")}
      />


      {/* Y coordinate - available for all shapes */}

      <label>Y Position</label>

      <input
        type="number"
        style={inputStyle}
        value={shape.y}
        onChange={e => handleNumberChange(e, "y")}
      />


      {/* Show width and height only for rectangles */}

      {shape.type === "rectangle" && (
        <>

          <label>Width</label>

          <input
            type="number"
            style={inputStyle}
            value={shape.width}
            min={5}
            onChange={e =>
              handleNumberChange(e, "width", 5)
            }
          />


          <label>Height</label>

          <input
            type="number"
            style={inputStyle}
            value={shape.height}
            min={5}
            onChange={e =>
              handleNumberChange(e, "height", 5)
            }
          />

        </>
      )}


      {/* Show radius only for circles */}

      {shape.type === "circle" && (
        <>

          <label>Radius</label>

          <input
            type="number"
            style={inputStyle}
            value={shape.radius}
            min={5}
            onChange={e =>
              handleNumberChange(e, "radius", 5)
            }
          />

        </>
      )}


      {/* Show text content and font size only for text */}

      {shape.type === "text" && (
        <>

          <label>Text Content</label>

          <input
            type="text"
            style={inputStyle}
            value={shape.text}
            onChange={e =>
              handleChange("text", e.target.value)
            }
            onBlur={e => {
              // Prevent empty text from becoming invisible
              if (!e.target.value.trim()) {
                handleChange("text", "Text");
              }
            }}
          />


          <label>Font Size</label>

          <input
            type="number"
            style={inputStyle}
            value={shape.fontSize}
            min={5}
            onChange={e =>
              handleNumberChange(e, "fontSize", 5)
            }
          />

        </>
      )}


      {/* Rotation - available for all shapes */}

      <label>Rotation</label>

      <input
        type="number"
        style={inputStyle}
        value={shape.rotation}
        onChange={e =>
          handleNumberChange(e, "rotation")
        }
      />


      {/* Fill colour - available for all shapes */}

      <label>Fill Colour</label>

      <input
        type="color"
        style={{
          ...inputStyle,
          height: "40px",
          cursor: "pointer"
        }}
        value={shape.fill}
        onChange={e =>
          handleChange("fill", e.target.value)
        }
      />

    </div>
  );

}

export default PropertiesPanel;