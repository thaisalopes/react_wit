import React from "react";
import Tracklist from "../tracklist/Tracklist";

function Playlist() {
  return (
    <div>
      <h2>Playlist</h2>
      <input defaultValue="New Playlist" />
      <Tracklist />
      <button>SAVE TO SPOTIFY</button>
    </div>
  );
}

export default Playlist;
