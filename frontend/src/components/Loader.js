import React from "react";
import { ClipLoader } from "react-spinners";

function Loader() {
  return (
    <div style={{ marginTop: "20px" }}>
      <ClipLoader color="white" size={50} />
      <p>Analyzing Image...</p>
    </div>
  );
}

export default Loader;