import React, { useState } from "react";

function ComponentList({ components }) {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h3>Components</h3>

      {components.map((comp) => (
        <div
          key={comp.id}
          style={{
            padding: "8px",
            cursor: "pointer",
            background: selected === comp.id ? "#d0e8ff" : "white"
          }}
          onClick={() => setSelected(comp.id)}
        >
          {comp.name}
        </div>
      ))}
    </div>
  );
}

export default ComponentList;