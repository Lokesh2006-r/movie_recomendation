import React from "react";
import MovieCard from "./MovieCard";

export default function Profile({ user }) {
  const [watchlist, setWatchlist] = React.useState([]);
  const [favorites, setFavorites] = React.useState([]);

  React.useEffect(() => {
    if (!user) return;
    fetch(`http://localhost:5000/api/watchlist/${user.uid}`)
      .then(r => r.json())
      .then(data => setWatchlist(data.watchlist || []))
      .catch(console.error);

    fetch(`http://localhost:5000/api/favorites/${user.uid}`)
      .then(r => r.json())
      .then(data => setFavorites(data.favorites || []))
      .catch(console.error);
  }, [user]);

  if (!user) return <div>Please login to view your profile.</div>;

  return (
    <div>
      <h2 className="text-2xl mb-4">Your Profile</h2>

      <section className="mb-6">
        <h3 className="text-xl">Watchlist</h3>
        {watchlist.length === 0 && <p>No items</p>}
        <div className="grid grid-cols-4 gap-4 mt-2">
          {watchlist.map(m => <MovieCard key={m.id} movie={m} user={user} />)}
        </div>
      </section>

      <section>
        <h3 className="text-xl">Favorites</h3>
        {favorites.length === 0 && <p>No favorites</p>}
        <div className="grid grid-cols-4 gap-4 mt-2">
          {favorites.map(m => <MovieCard key={m.id} movie={m} user={user} />)}
        </div>
      </section>
    </div>
  );
}
