import { Rect, Circle, Text } from "react-konva";

function ShapeRenderer({
  shape,
  updateShape,
  onSelect,
  setTransformPreview
}) {

  const { type, ...properties } = shape;


  function getTransformProperties(node) {

    const scaleX = node.scaleX();
    const scaleY = node.scaleY();

    const changes = {
      x: node.x(),
      y: node.y(),
      rotation: node.rotation()
    };

    if (type === "rectangle") {

      changes.width = Math.max(
        5,
        node.width() * scaleX
      );

      changes.height = Math.max(
        5,
        node.height() * scaleY
      );

    }

    if (type === "circle") {

      changes.radius = Math.max(
        5,
        node.radius() * scaleX
      );

    }

    if (type === "text") {

      changes.fontSize = Math.max(
        5,
        node.fontSize() * scaleX
      );

    }

    return changes;

  }


  // While resizing or rotating

  function handleTransform(e) {

    const changes = getTransformProperties(e.target);

    setTransformPreview({
      id: shape.id,
      changes: changes
    });

  }


  // When resizing or rotation finishes

  function handleTransformEnd(e) {

    const node = e.target;

    const changes = getTransformProperties(node);

    node.scaleX(1);
    node.scaleY(1);

    updateShape(shape.id, changes);

    setTransformPreview(null);

  }


  // While dragging

  function handleDrag(e) {

    updateShape(shape.id, {
      x: e.target.x(),
      y: e.target.y()
    });

  }


  const commonProps = {

    ...properties,

    draggable: true,

    onMouseDown: onSelect,
    onTouchStart: onSelect,

    onDragMove: handleDrag,
    onDragEnd: handleDrag,

    onTransform: handleTransform,
    onTransformEnd: handleTransformEnd

  };


  if (type === "rectangle") {
    return <Rect {...commonProps} />;
  }

  if (type === "circle") {
    return <Circle {...commonProps} />;
  }

  if (type === "text") {
    return <Text {...commonProps} />;
  }

  return null;

}

export default ShapeRenderer;