import { useRef, useEffect } from "react";
import { Stage, Layer, Transformer } from "react-konva";
import ShapeRenderer from "./ShapeRenderer";

function Canvas({
  shapes,
  updateShape,
  selectedId,
  setSelectedId,
  setTransformPreview
}) {

  const layerRef = useRef(null);
  const transformerRef = useRef(null);

  const selectedShape = shapes.find(
    shape => shape.id === selectedId
  );

  useEffect(() => {

    const layer = layerRef.current;
    const transformer = transformerRef.current;

    if (!layer || !transformer) return;

    const selectedNode = layer.getChildren().find(
      node => node.id() === selectedId
    );

    if (selectedNode) {

      transformer.nodes([selectedNode]);

    } else {

      transformer.nodes([]);

    }

    layer.batchDraw();

  }, [selectedId]);

  function handleDeselect(e) {

    if (e.target === e.target.getStage()) {
      setSelectedId(null);
    }

  }

  return (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "safe center",
        padding: "20px",
        overflow: "auto",
        backgroundColor: "#e9edf2"
      }}
    >

      <div
        style={{
          backgroundColor: "white",
          boxShadow: "0 3px 15px #00000015",
          flexShrink: 0
        }}
      >

        <Stage
          width={700}
          height={500}
          onMouseDown={handleDeselect}
          onTouchStart={handleDeselect}
        >

          <Layer ref={layerRef}>

            {shapes.map(shape => (

              <ShapeRenderer
                key={shape.id}
                shape={shape}
                updateShape={updateShape}
                onSelect={() => setSelectedId(shape.id)}
                setTransformPreview={setTransformPreview}
              />

            ))}

            <Transformer
              ref={transformerRef}
              rotateEnabled={true}
              resizeEnabled={true}
              flipEnabled={false}
              keepRatio={selectedShape?.type !== "rectangle"}
              shiftBehavior="none"

              enabledAnchors={
                selectedShape?.type === "rectangle"
                  ? [
                      "top-left",
                      "top-center",
                      "top-right",
                      "middle-left",
                      "middle-right",
                      "bottom-left",
                      "bottom-center",
                      "bottom-right"
                    ]
                  : [
                      "top-left",
                      "top-right",
                      "bottom-left",
                      "bottom-right"
                    ]
              }

              boundBoxFunc={(oldBox, newBox) => {

                if (
                  newBox.width < 5 ||
                  newBox.height < 5
                ) {
                  return oldBox;
                }

                return newBox;
              }}
            />

          </Layer>

        </Stage>

      </div>

    </div>
  );
}

export default Canvas;