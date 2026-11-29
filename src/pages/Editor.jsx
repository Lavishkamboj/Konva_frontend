import { useState } from "react";

import Navbar from "../components/Navbar";
import Toolbar from "../components/Toolbar";
import PropertiesPanel from "../components/PropertiesPanel";
import Canvas from "../canvas/Canvas";

import { createShape } from "../utils/createShape";

function Editor() {

  const [shapes, setShapes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [transformPreview, setTransformPreview] = useState(null);

  function addShape(type) {

    const newShape = createShape(type);

    setShapes(prev => [...prev, newShape]);

    setSelectedId(newShape.id);

  }

  function updateShape(id, changes) {

    setShapes(prev =>
      prev.map(shape =>
        shape.id === id
          ? { ...shape, ...changes }
          : shape
      )
    );

  }

  function deleteShape() {

    if (selectedId === null) return;

    setShapes(prev =>
      prev.filter(shape => shape.id !== selectedId)
    );

    setSelectedId(null);

  }
  //for properties panel
  const selectedShape = shapes.find(
  shape => shape.id === selectedId
);

//actually when transforming ,we are updateing state after releasing mouse, and while resizing our properties panel shows same values until mouse is relesed, to show the changes in properties panel while transforming, so to show it live changing we used transformPreview ,it is set in shapeRenderer ,whenever chnages occur we store it in here , so that properties panel can show the changes live while transforming and then we pass this varibale in Properties panel so that values chnages live while we are trabsforming.Why not directly update shapes while resizing? Because Konva is already scaling the shape internally. Updating its actual dimensions simultaneously could cause double scaling.

//it is first passed in shapeRenderer where live changes are stored in it and then simultaneiously it is paseed in properties panel to show the live changes while transforming, and then when mouse is released we update the actual shape in shapes array and set transformPreview to null so that properties panel shows the actual values of shape after transformation is done.
const displayedShape =
  selectedShape && transformPreview?.id === selectedId
    ? { ...selectedShape, ...transformPreview.changes }
    : selectedShape;

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        color: "#1e293b",
        backgroundColor: "#e9edf2"
      }}
    >

      <Navbar
  shapes={shapes}
  setShapes={setShapes}
  setSelectedId={setSelectedId}
  setTransformPreview={setTransformPreview}
/>

      <div
        style={{
          display: "flex",
          minHeight: "calc(100vh - 65px)"
        }}
      >

        <Toolbar
          addShape={addShape}
          deleteShape={deleteShape}
          selectedId={selectedId}
        />

        <Canvas
  shapes={shapes}
  updateShape={updateShape}
  selectedId={selectedId}
  setSelectedId={setSelectedId}
  setTransformPreview={setTransformPreview}
/>

       <PropertiesPanel
  key={selectedId}
  shape={displayedShape}
  updateShape={updateShape}
/>

      </div>

    </div>
  );
}

export default Editor;