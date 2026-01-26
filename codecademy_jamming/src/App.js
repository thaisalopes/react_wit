import React from "react";
import "./App.css";
import SearchBar from "./components/searchBar/SearchBar";
import SearchResults from "./components/searchResults/SearchResults";
import Playlist from "./components/playlist/Playlist";


function App() {
  return (
    <div>
      <h1>Jammming</h1>
      <SearchBar />
      <div style={{ display: "flex", gap: "2rem", padding: "1rem" }}>
        <SearchResults />
        <Playlist />
      </div>
    </div>
  );
}

export default App;
