import "./playLIst.css";

function Playlist({ newPlaylist, dispatch }) {
  return (
    <div className="playlist">
      <h2>Playlist</h2>
      <div className="playList">
        {newPlaylist.map((song) => (
          <div key={song.id} className="songItem">
            <img src={song.img} alt="" />
            <div className="songDetails">
              <h3>{song.title}</h3>
              <p>{song.artist}</p>
              <p>Duration: {song.duration}</p>
            </div>
            <button onClick={() => dispatch({ type: 'REMOVE_SONG', payload: song.id })}>Remove</button>
            <button onClick={() => dispatch({ type: 'MOVE_LEFT', payload: song.id })} className="left">⬅️</button>
            <button onClick={() => dispatch({ type: 'MOVE_RIGHT', payload: song.id })} className="right">➡️</button>
          </div>
        ))}
        {newPlaylist.length === 0 && (
          <p className="empty-message">No songs in playlist yet</p>
        )}
      </div>
      <button onClick={() => dispatch({ type: "CLEAR_ALL_SONGS" })}>
        Clear All
      </button>
    </div>
  );
}

export default Playlist;
