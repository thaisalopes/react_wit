// src/App.js
import React, { useState } from "react";
import "./App.css";
import SearchBar from "./components/searchBar/SearchBar";
import SearchResults from "./components/searchResults/SearchResults";
import Playlist from "./components/playlist/Playlist";
import Spotify from "./util/Spotify";


function App() {
  Spotify.getAccessToken();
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

  const addTrack = (track) => {
    const isAlreadyInPlaylist = playlistTracks.some(
      (savedTrack) => savedTrack.id === track.id
    );
    if (!isAlreadyInPlaylist) {
      setPlaylistTracks([...playlistTracks, track]);
    }
  };

  const removeTrack = (track) => {
    setPlaylistTracks(
      playlistTracks.filter((savedTrack) => savedTrack.id !== track.id)
    );
  };

  return (
    <div>
      <h1>Jammming</h1>
      <SearchBar />
      <div style={{ display: "flex", gap: "2rem", padding: "1rem" }}>
        <SearchResults searchResults={searchResults} onAdd={addTrack} />
        <Playlist
          playlistName={playlistName}
          playlistTracks={playlistTracks}
          onNameChange={setPlaylistName}
          onRemove={removeTrack}
        />
      </div>
    </div>
  );
}

export default App;
