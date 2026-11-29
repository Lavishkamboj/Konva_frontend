function Toolbar({ addShape, deleteShape, selectedId }) {

  const buttonStyle = {
    padding: "10px 15px",
    border: "1px solid #d1d5db",
    borderRadius: "5px",
    backgroundColor: "white",
    cursor: "pointer",
    fontSize: "14px",
    color: "#1e293b"
  };

  return (
    <div
      style={{
        width: "150px",
        flexShrink: 0,
        backgroundColor: "white",
        padding: "15px",
        borderRight: "1px solid #ddd",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        boxSizing: "border-box"
      }}
    >

      <h3 style={{ margin: 0 }}>Tools</h3>

      <button
        style={buttonStyle}
        onClick={() => addShape("rectangle")}
      >
        Rectangle
      </button>

      <button
        style={buttonStyle}
        onClick={() => addShape("circle")}
      >
        Circle
      </button>

      <button
        style={buttonStyle}
        onClick={() => addShape("text")}
      >
        Text
      </button>

      <button
  style={{
    ...buttonStyle,
    color: "#dc2626",
    opacity: selectedId === null ? 0.5 : 1,
    cursor: selectedId === null ? "not-allowed" : "pointer"
  }}
  onClick={deleteShape}
  disabled={selectedId === null}
>
  Delete
</button>

    </div>
  );
}

export default Toolbar;