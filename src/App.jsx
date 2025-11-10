import { useState, useReducer, useEffect } from "react";
import Playlist from "./components/playlist";
import "./App.css";
import { setItem, getItem } from "./utils/localStorage";

function App() {
  function playlistReducer(playlist, action) {
    switch (action.type) {
      case "ADD_SONG": {
        const songToAdd = action.payload;
        if (
          !songToAdd ||
          !songToAdd.title ||
          !songToAdd.artist ||
          !songToAdd.duration
        ) {
          alert("Fill in All Details");
          return playlist;
        }
        return [...playlist, songToAdd];
      }
      case "REMOVE_SONG": {
        return playlist.filter((song) => song.id !== action.payload);
      }
      case "CLEAR_ALL_SONGS": {
        return [];
      }
      case "MOVE_LEFT": {
        const index = playlist.findIndex((song) => song.id === action.payload);
        if (index > 0) {
          const newState = [...playlist];
          const [movedSong] = newState.splice(index, 1);
          newState.splice(index - 1, 0, movedSong);
          return newState;
        } else {
          return playlist;
        }
      }
      case "MOVE_RIGHT": {
        const index = playlist.findIndex((song) => song.id === action.payload);
        if (index < playlist.length - 1) {
          const newState = [...playlist];
          const [movedSong] = newState.splice(index, 1);
          newState.splice(index + 1, 0, movedSong);
          return newState;
        } else {
          return playlist;
        }
      }
    }
  }

  const [playlist, dispatch] = useReducer(playlistReducer,[], () => {
    const saved = getItem("playlist");
    return saved || [];
  });
  
  useEffect(()=> {
    setItem('playlist', playlist)
  }, [playlist])

  const [song, setSong] = useState(() => {
    const item = getItem("song");
    return (
      item || {
        id: Date.now(),
        img: "dis.png",
        title: "",
        artist: "",
        duration: "",
      }
    );
  });

  useEffect(() => {
    setItem("song", song);
  }, [song]);

  return (
    <div className="App">
      <h1>Music Playlist Adder</h1>
      <div className="body">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            dispatch({ type: "ADD_SONG", payload: song });
            setSong({
              id: Date.now(),
              img: "dis.png",
              title: "",
              artist: "",
              duration: "",
            });
          }}
          onReset={() =>
            setSong({
              id: Date.now(),
              img: "dis.png",
              title: "",
              artist: "",
              duration: "",
            })
          }
        >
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
          playlist={playlist}
          dispatch={dispatch}
          className="playlist"
        />
      </div>
    </div>
  );
}

export default App;
