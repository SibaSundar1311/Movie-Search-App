import React from 'react'
import MovieCard from '../components/MovieCard';
import { useState, useEffect } from 'react';
import {searchMovies, getPopularMovies} from '/src/services/api.js';
import '../css/Home.css';

function Home() {
    const [searchQuery, setSearchQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadPopularMovies = async () => {
        try {
            const popularMovies = await getPopularMovies();
            setMovies(popularMovies);
        } catch (err) {
            console.log(err);
            setError("Failed to load movies...");
        } finally {
            setLoading(false);
        }
        };

        loadPopularMovies();
    }, []);
    
    const handleSearch= async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) {
            setError("Please enter a search query.");
            return;
        }
        if(loading) return; // Prevent multiple searches while loading
        setLoading(true);
        setError(null);
        searchMovies(searchQuery)
            .then((results) => {
                if (results.length === 0) {
                    setError("No movies found for your search.");
                } else {
                    setMovies(results);
                }
            })
            .catch((err) => {
                console.error(err);
                setError("Failed to search movies.");
            })
            .finally(() => {
                setLoading(false);
            });
    }

  return (
    <div className='home'>
        <form onSubmit={handleSearch} className='search-form'>
            <input type="text" placeholder='Search for a movie...' className='search-input' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            <button type='submit' className='search-button'>Search</button>
        </form>

        {error && <div className='error-message'>{error}</div>}

        {loading ? (<div className='loading'>Loading movies...</div>) : (<div className="movies-grid">
            {movies.map((movie) => (movie.title.toLowerCase().startsWith(searchQuery)) && <MovieCard key={movie.id} movie={movie} />)}
        </div>)}
    </div>
  )
}

export default Home