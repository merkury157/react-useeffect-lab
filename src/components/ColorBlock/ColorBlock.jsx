import { useEffect, useState } from "react";
import "./ColorBlock.css";

function ColorBlock() {
  const [color, setColor] = useState("red");

  const changeColor = () => {
    setColor((prevColor) => (prevColor === "red" ? "blue" : "red"));
  };

  useEffect(() => {
    console.log("Поточний колір блока:", color);
  }, [color]);

  return (
    <div className="color-block-container">
      <h2>Зміна кольору блока</h2>

      <div
        className="color-block"
        style={{ backgroundColor: color }}
      ></div>

      <button className="color-button" onClick={changeColor}>
        Змінити колір
      </button>
    </div>
  );
}

export default ColorBlock;