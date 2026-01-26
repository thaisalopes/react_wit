import React, { useState } from "react";
import "./App.css";
import SearchBar from "./components/searchBar/SearchBar";
import SearchResults from "./components/searchResults/SearchResults";
import Playlist from "./components/playlist/Playlist";

function App() {
  const [searchResults] = useState([
    { id: 1, name: "Blinding Lights", artist: "The Weeknd", album: "After Hours" },
    { id: 2, name: "Levitating", artist: "Dua Lipa", album: "Future Nostalgia" },
    { id: 3, name: "Bad Guy", artist: "Billie Eilish", album: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?" },
  ]);

  const [playlistName, setPlaylistName] = useState("My Playlist");
  const [playlistTracks, setPlaylistTracks] = useState([
    { id: 10, name: "Dreams", artist: "Fleetwood Mac", album: "Rumours" },
    { id: 11, name: "Yellow", artist: "Coldplay", album: "Parachutes" },
  ]);

  return (
    <div>
      <h1>Jammming</h1>
      <SearchBar />
      <div style={{ display: "flex", gap: "2rem", padding: "1rem" }}>
        <SearchResults searchResults={searchResults} />
        <Playlist
          playlistName={playlistName}
          playlistTracks={playlistTracks}
          onNameChange={setPlaylistName}
        />
      </div>
    </div>
  );
}

export default App;
