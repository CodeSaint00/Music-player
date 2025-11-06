import { useState } from "react";
import Playlist from "./components/playlist";
import "./App.css";

function App() {
  const [song, setSong] = useState({
    id: Date.now(),
    img: "dis.png",
    title: "",
    artist: "",
    duration: "",
  });
  const [songs, setSongs] = useState([]);

  const handleAddSong = (e) => {
    e.preventDefault();
    console.log("Song added:", song);
    // Here you can add logic to actually add the song to a playlist or database
    if (!song.title || !song.artist || !song.duration) {
      alert("Please fill in all fields before adding a song.");
    } else {
      setSongs([
        ...songs,
        {
          id: Date.now(),
          title: song.title,
          artist: song.artist,
          duration: song.duration,
          img: "dis.png",
        },
      ]);
      setSong({
        title: "",
        artist: "",
        duration: "",
      });
    }
  };
  const handleReset = (e) => {
    e.preventDefault();
    setSong({
      title: "",
      artist: "",
      duration: "",
    });
  };

  const clearList = () => {
    setSongs([]);
  };
  const removeSong = (id) => {
    setSongs(songs.filter((song) => song.id !== id));
  };

  return (
    <div className="App">
      <h1>Music Playlist Adder</h1>
      <div className="body">
        <form onSubmit={handleAddSong} onReset={handleReset}>
          <input
            type="text"
            value={song.title}
            placeholder="Song Title"
            onChange={(e) => setSong({ ...song, title: e.target.value })}
          />
          <input
            type="text"
            value={song.artist}
            placeholder="Artist"
            onChange={(e) => setSong({ ...song, artist: e.target.value })}
          />
          <input
            type="duration"
            value={song.duration}
            placeholder="Song Duration"
            onChange={(e) => setSong({ ...song, duration: e.target.value })}
            list="durationOptions"
          />
          <datalist id="durationOptions">
            <option value="cover 00:30" />
            <option value="01:00" />
            <option value="02:00" />
            <option value="03:00" />
            <option value="05:00" />
            <option value="08:00" />
            <option value="10:00" />
          </datalist>
          <div className="buttons">
            <button type="submit">Add Song</button>
            <button type="reset">Clear</button>
          </div>
        </form>
        <Playlist
          songs={songs}
          clearList={clearList}
          removeSong={removeSong}
          className="playlist"
        />
      </div>
    </div>
  );
}

export default App;
