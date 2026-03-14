import React, { useState } from "react";

function DiagramViewer({ image }) {
  const [zoom, setZoom] = useState(1);

  return (
    <div>
      <button onClick={() => setZoom(zoom + 0.2)}>Zoom In</button>
      <button onClick={() => setZoom(zoom - 0.2)}>Zoom Out</button>
      <button onClick={() => setZoom(1)}>Reset</button>

      {image && (
        <div style={{ marginTop: "20px" }}>
          <img
            src={image}
            alt="diagram"
            style={{ transform: `scale(${zoom})`, maxWidth: "400px" }}
          />
        </div>
      )}
    </div>
  );
}

export default DiagramViewer;