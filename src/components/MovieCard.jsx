import { useState, useEffect } from "react";
import { useMovieContext } from "../contexts/MovieContext";
import "../css/MovieCard.css";

function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useMovieContext();
  const inWatchlist = isInWatchlist(movie.id);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if (favorites.some((fav) => fav.id === movie.id)) {
      setIsFavorite(true);
    }
  }, [movie.id]);

  const onFavoriteClick = (e) => {
    e.preventDefault();
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFavorite) {
      const updatedFavorites = favorites.filter((fav) => fav.id !== movie.id);
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      setIsFavorite(false);
    } else {
      favorites.push(movie);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };

  const onWatchlistClick = (e) => {
    e.preventDefault();
    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className="movie-overlay">
          <button
            className={`favorite-btn ${isFavorite ? "active" : ""}`}
            onClick={onFavoriteClick}
          >
            {isFavorite ? "❤️" : "🤍"}
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split("-")[0]}</p>
        <button 
          className={`watchlist-btn ${inWatchlist ? "active" : ""}`}
          onClick={onWatchlistClick}
        >
          {inWatchlist ? "− Remove from Watchlist" : "+ Add to Watchlist"}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;