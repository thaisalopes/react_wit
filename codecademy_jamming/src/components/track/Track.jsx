// src/components/track/Track.jsx
import React from "react";

function Track({ track, onAdd, onRemove, isRemoval }) {
  if (!track) return null;

  const actionButton = isRemoval ? (
    <button onClick={() => onRemove(track)}>-</button>
  ) : (
    <button onClick={() => onAdd(track)}>+</button>
  );

  return (
    <div style={{ marginBottom: "1rem" }}>
      <h3 style={{ margin: 0 }}>{track.name}</h3>
      <p style={{ margin: "0.25rem 0" }}>
        {track.artist} | {track.album}
      </p>
      {actionButton}
    </div>
  );
}

export default Track;
