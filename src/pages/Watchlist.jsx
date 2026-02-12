import MovieGrid from '../components/MovieGrid';
import { useMovieContext } from '../contexts/MovieContext';
import '../css/App.css';

function Watchlist() {
  const { watchlist } = useMovieContext();

  return (
    <div className="main-content">
      <div className="content-header">
        <h2>Your Watchlist</h2>
        <p>Save movies you want to watch later</p>
      </div>

      {watchlist.length > 0 ? (
        <MovieGrid movies={watchlist} />
      ) : (
        <div className="empty-state">
          <p>Your watchlist is empty. Go watch some movies you loser.</p>
        </div>
      )}
    </div>
  );
}

export default Watchlist;