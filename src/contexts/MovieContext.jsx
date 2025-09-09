import {createContext, useState, useContext, useEffect} from 'react'

const MovieContext = createContext()

export const MovieProvider = ({children}) => {

    const [favorites, setFavourites] = useState([]);

    useEffect(() => {
        const storedFavourites = localStorage.getItem('favorites')
        if (storedFavourites) {
            setFavourites(JSON.parse(storedFavourites));
        };
    }, []);

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);
    
    
    const addToFavourites = (movie) => {
      setFavourites(prev => [...prev, movie]);
    }
    
    const removeFromFavourites = (movieId) => {
      setFavourites(prev => prev.filter(movie => movie.id !== movieId));
    }
    
    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId);
    }
    
    return (
    <MovieContext.Provider value={{ addToFavourites, removeFromFavourites, isFavorite, favorites }}>
      {children}
    </MovieContext.Provider>
    )
}

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error('useMovieContext must be used within a MovieProvider');
  }
  return context;
};
