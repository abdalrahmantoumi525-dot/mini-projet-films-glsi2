import { useContext } from "react";
import { Link } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
import "./Favoris.css";

function Favoris() {
  const { films, favorisIds, loading } = useContext(MovieContext);

  if (loading) {
    return <p>Chargement des favoris...</p>;
  }

  const filmsFavoris = films.filter((film) =>
    favorisIds.some((favId) => String(favId) === String(film.id))
  );

  return (
    <section className="favoris-page">
      <h2>Mes favoris ({filmsFavoris.length})</h2>

      {filmsFavoris.length === 0 ? (
        <div>
          <p>Aucun film dans vos favoris pour le moment.</p>
          <Link to="/films">Découvrir les films</Link>
        </div>
      ) : (
        <div className="films-grid">
          {filmsFavoris.map((film) => (
            <MovieCard key={film.id} film={film} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favoris;