
import { useState } from 'react';
import './App.css';

const App = () => {
  const [search, setSearch] = useState('');
  const [result, setResult] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();

    if (!search.trim()) {
      setError('Please enter a movie name');
      setResult([]);
      return;
    }

    const apiKey = '3465fe5c';

    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(search)}`;

    try {
      setLoading(true);
      setError('');
      setResult([]);

      const res = await fetch(url);
      const data = await res.json();

      if (data.Response === 'False') {
        throw new Error(data.Error || 'Movie not found');
      }

      setResult(data.Search || []);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">

      <h1>Movie Search App</h1>

      <form onSubmit={searchMovie}>
        <input
          type="search"
          placeholder="Enter movie name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          Search
        </button>
      </form>

      {loading && <h3>Loading...</h3>}

      {error && <p className="error">{error}</p>}

      <div className="movies">
        {result.map((movie) => (
          <div className="movie" key={movie.imdbID}>

            <img
              src={
                movie.Poster !== 'N/A'
                  ? movie.Poster
                  : 'https://placehold.co/200x300?text=No+Poster'
              }
              alt={movie.Title}
            />

            <h3>{movie.Title}</h3>

            <p>Year: {movie.Year}</p>

            <p>Type: {movie.Type}</p>

          </div>
        ))}
      </div>

    </div>
  );
};

export default App;
