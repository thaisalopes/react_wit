import React from "react";

function Track({ track }) {
  if (!track) return null;

  return (
    <div>
      <h3>{track.name}</h3>
      <p>{track.artist} | {track.album}</p>
      <button>+</button>
    </div>
  );
}

export default Track;
