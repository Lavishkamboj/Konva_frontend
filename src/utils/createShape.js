export function createShape(type) {

  const common = {
    id: crypto.randomUUID(),
    type: type,
    x: 100,
    y: 100,
    rotation: 0,
    fill: "#3498db"
  };

  if (type === "rectangle") {
    return {
      ...common,
      width: 150,
      height: 100
    };
  }

  if (type === "circle") {
    return {
      ...common,
      radius: 50
    };
  }

  if (type === "text") {
    return {
      ...common,
      text: "Hello World",
      fontSize: 25,
      fill: "#000000"
    };
  }

  throw new Error("Invalid shape type");
}