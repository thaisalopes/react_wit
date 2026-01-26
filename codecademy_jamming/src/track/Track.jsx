import React from "react";

function Track() {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
      <div>
        <h3>Track Name</h3>
        <p>Artist | Album</p>
      </div>
      <button>+</button>
    </div>
  );
}

export default Track;
