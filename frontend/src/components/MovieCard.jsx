import React from "react";

// Helper to add to watchlist/favorites via backend (Firestore)
async function postToBackend(path, body) {
  const res = await fetch(path, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(body)
  });
  return res.json();
}

export default function MovieCard({ movie, user }) {
  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` : "";

  const addToWatchlist = async () => {
    if (!user) return alert("Login required");
    await postToBackend(`http://localhost:5000/api/watchlist/${user.uid}`, { movie });
    alert("Added to watchlist");
  };

  const addToFavorites = async () => {
    if (!user) return alert("Login required");
    await postToBackend(`http://localhost:5000/api/favorites/${user.uid}`, { movie });
    alert("Added to favorites");
  };

  // return (
  //   <div className="bg-gray-800 rounded-lg overflow-hidden p-2">
  //     <img src={poster} alt={movie.title} className="rounded-md w-full" />
  //     <h3 className="mt-2 font-semibold">{movie.title}</h3>
  //     <p className="text-sm text-gray-300">Rating: {movie.vote_average}</p>
  //     <div className="mt-2 flex gap-2">
  //       <button onClick={addToWatchlist} className="bg-indigo-600 px-2 py-1 rounded">+ Watchlist</button>
  //       <button onClick={addToFavorites} className="bg-pink-600 px-2 py-1 rounded">❤ Favorite</button>
  //     </div>
  //   </div>
  // );

  return (
  <div className="bg-gray-800 rounded-lg overflow-hidden p-2 shadow-md transform hover:scale-105 transition duration-200">
    <img
      src={poster}
      alt={movie.title}
      className="rounded-md w-full h-56 object-cover"
    />
    <h3 className="mt-2 font-semibold text-sm sm:text-base truncate text-white">
      {movie.title}
    </h3>
    <p className="text-xs sm:text-sm text-gray-300">
      ⭐ {movie.vote_average}
    </p>
    <div className="mt-2 flex flex-wrap gap-2">
      <button
        onClick={addToWatchlist}
        className="bg-indigo-600 hover:bg-indigo-700 px-2 py-1 rounded text-xs sm:text-sm"
      >
        + Watchlist
      </button>
      <button
        onClick={addToFavorites}
        className="bg-pink-600 hover:bg-pink-700 px-2 py-1 rounded text-xs sm:text-sm"
      >
        ❤ Favorite
      </button>
    </div>
  </div>
);

}
