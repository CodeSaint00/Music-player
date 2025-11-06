import "./playLIst.css";

function Playlist({ songs = [], clearList, removeSong }) {
  return (
    <div className="playlist">
      <h2>Playlist</h2>
      <div className="playList">
        {songs.map((song) => (
          <div key={song.id} className="songItem">
            <img src={song.img} alt="" />
            <div className="songDetails">
              <h3>{song.title}</h3>
              <p>{song.artist}</p>
              <p>Duration: {song.duration}</p>
            </div>
            <button onClick={() => removeSong(song.id)}>Remove</button>
          </div>
        ))}
        {songs.length === 0 && (
          <p className="empty-message">No songs in playlist yet</p>
        )}
      </div>
      <button onClick={clearList}>Clear All</button>
    </div>
  );
}

export default Playlist;
