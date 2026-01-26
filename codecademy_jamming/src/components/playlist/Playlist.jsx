import React from "react";
import Tracklist from "../tracklist/Tracklist";

function Playlist({ playlistName, playlistTracks, onNameChange }) {
  return (
    <div>
      <h2>Playlist</h2>

      <input
        value={playlistName}
        onChange={(e) => onNameChange(e.target.value)}
      />

      <Tracklist tracks={playlistTracks} />

      <button>SAVE TO SPOTIFY</button>
    </div>
  );
}

export default Playlist;
