import React, { useState } from "react";
import "./BuildingBlocks.css"; // custom styles

export default function BuildingBlocks() {
  const shapes = [
    { name: "Circle", color: "red", emoji: "🔴" },
    { name: "Square", color: "blue", emoji: "🟦" },
    { name: "Triangle", color: "yellow", emoji: "🔺" },
    { name: "Star", color: "green", emoji: "⭐" },
  ];

  const [message, setMessage] = useState("Click the blocks to learn shapes and colors!");
  const [score, setScore] = useState(0);

  function handleClick(shape) {
    setMessage(`This is a ${shape.color} ${shape.name}! Great job!`);
    setScore((prev) => prev + 1);
  }

  return (
    <div className="learning-container">
      <h1>🧱 Autism Learning – Building Blocks</h1>
      <p className="instruction">{message}</p>

      <div className="blocks-container">
        {shapes.map((shape) => (
          <div
            key={shape.name}
            className={`block ${shape.color}`}
            onClick={() => handleClick(shape)}
          >
            <span className="emoji">{shape.emoji}</span>
            <span className="label">{shape.name}</span>
          </div>
        ))}
      </div>

      <div className="score">✨ Your Score: {score}</div>
    </div>
  );
}
