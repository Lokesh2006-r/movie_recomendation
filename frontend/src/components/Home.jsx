// import React from "react";
// import MovieCard from "./MovieCard";

// export default function Home({ user }) {
//   const [movies, setMovies] = React.useState([]);
//   const [query, setQuery] = React.useState("");

//   React.useEffect(() => {
//     fetch("http://localhost:5000/api/trending")
//       .then(r => r.json())
//       .then(data => setMovies(data.results || []))
//       .catch(err => console.error(err));
//   }, []);

//   const search = async (e) => {
//     e.preventDefault();
//     if (!query) return;
//     const res = await fetch(`http://localhost:5000/api/search?q=${encodeURIComponent(query)}`);
//     const data = await res.json();
//     setMovies(data.results || []);
//   };

//   return (
//     <div>
//       <form onSubmit={search} className="mb-4">
//         <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search movies..." className="p-2 rounded text-black w-64" />
//         <button className="ml-2 bg-blue-600 px-3 py-1 rounded">Search</button>
//       </form>
//       <div className="grid grid-cols-4 gap-4">
//         {movies.map(m => <MovieCard key={m.id} movie={m} user={user} />)}
//       </div>
//     </div>
//   );
// }









// from flask import Flask, jsonify, request
// import requests
// import os
// from flask_cors import CORS
// from dotenv import load_dotenv

// load_dotenv()

// app = Flask(__name__)
// CORS(app)  # Allow frontend to access backend

// TMDB_API_KEY = os.getenv("TMDB_API_KEY")
// TMDB_BASE_URL = "https://api.themoviedb.org/3"

// @app.route('/')
// def home():
//     return jsonify({"message": "🎬 Flask backend is running successfully!"})

// @app.route('/api/trending', methods=['GET'])
// def get_trending():
//     url = f"{TMDB_BASE_URL}/trending/movie/week"
//     params = {"api_key": TMDB_API_KEY}
//     response = requests.get(url, params=params)
//     return jsonify(response.json())

// @app.route('/api/search', methods=['GET'])
// def search_movies():
//     query = request.args.get('q')
//     if not query:
//         return jsonify({"results": []})
//     url = f"{TMDB_BASE_URL}/search/movie"
//     params = {"api_key": TMDB_API_KEY, "query": query}
//     response = requests.get(url, params=params)
//     return jsonify(response.json())

// if __name__ == "__main__":
//     app.run(debug=True)











import React from "react";
import MovieCard from "./MovieCard";

export default function Home({ user }) {
  const [movies, setMovies] = React.useState([]);
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    fetch("http://localhost:5000/api/trending")
      .then(r => r.json())
      .then(data => setMovies(data.results || []))
      .catch(err => console.error(err));
  }, []);

  const search = async (e) => {
    e.preventDefault();
    if (!query) return;
    const res = await fetch(`http://localhost:5000/api/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    setMovies(data.results || []);
  };

  return (
    <div>
      <form onSubmit={search} className="mb-4">
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search movies..."
          className="p-2 rounded text-black w-64"
        />
        <button className="ml-2 bg-blue-600 px-3 py-1 rounded">Search</button>
      </form>

<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 p-4">
  {movies.map(m => (
    <MovieCard key={m.id} movie={m} user={user} />
  ))}
</div>

    </div>
  );
}
