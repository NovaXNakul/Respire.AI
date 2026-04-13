import React from "react";


function Upload({ setFile, setPreview }) {
  const handleChange = (e) => {
    const file = e.target.files[0];
    setFile(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <div>
      <input type="file" onChange={handleChange} />
      <br /><br />
    </div>
  );
}

export default Upload;