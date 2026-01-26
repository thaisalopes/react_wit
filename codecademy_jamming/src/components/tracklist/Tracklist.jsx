// src/components/tracklist/Tracklist.jsx
import React from "react";
import Track from "../track/Track";

function Tracklist({ tracks = [], onAdd, onRemove, isRemoval }) {
  return (
    <div>
      {tracks.map((track) => (
        <Track
          key={track.id}
          track={track}
          onAdd={onAdd}
          onRemove={onRemove}
          isRemoval={isRemoval}
        />
      ))}
    </div>
  );
}

export default Tracklist;
