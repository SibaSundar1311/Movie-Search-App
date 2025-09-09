import React from 'react'
import "../css/Favorites.css";
import { useMovieContext } from '../contexts/MovieContext';
import MovieCard from '../components/MovieCard';

function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites) {
    return (
      <div className='favorites-header'>
        <h2>Your Favourite Movies</h2>
        <p>Click on the ♥ to add or remove movies from your favourites.</p>
        <div className='favorites-list'>
          {favorites.map(movie => (
            <MovieCard  movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className='favorites-empty'>
        <h2>No Favourite Movies Yet</h2>
        <p>Start adding movies to your favourites and they will apper here.</p>
    </div>
  )
}

export default Favorites