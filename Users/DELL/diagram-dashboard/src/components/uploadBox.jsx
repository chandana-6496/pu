import React from "react";

function UploadBox({ onUpload }) {
  const handleFile = (e) => {
    const file = e.target.files[0];

    if (file) {
      const url = URL.createObjectURL(file);
      onUpload(file.name, url);
    }
  };

  return (
    <div>
      <input type="file" accept="image/png, image/jpeg, image/jpg" onChange={handleFile} />
    </div>
  );
}

export default UploadBox;