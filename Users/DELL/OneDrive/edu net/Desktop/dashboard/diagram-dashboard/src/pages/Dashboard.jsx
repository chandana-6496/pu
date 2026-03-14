import React, { useState } from "react";
import UploadBox from "../components/uploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import { getComponents } from "../services/api";

function Dashboard() {
  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");

  const components = getComponents();

  const handleUpload = (name, url) => {
    setFileName(name);
    setImage(url);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Diagram Dashboard</h1>

      <UploadBox onUpload={handleUpload} />

      {fileName && <p>File Name: {fileName}</p>}

      <div style={{ display: "flex", justifyContent: "center", gap: "40px", marginTop: "20px" }}>
        <DiagramViewer image={image} />
        <ComponentList components={components} />
      </div>
    </div>
  );
}

export default Dashboard;