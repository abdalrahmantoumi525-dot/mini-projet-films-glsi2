import { useContext, useMemo, useState } from "react";
import { MovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
import "./Films.css";

function Films() {
  const { films, loading, error } = useContext(MovieContext);
  const [rechercheTitre, setRechercheTitre] = useState("");
  const [genreSelectionne, setGenreSelectionne] = useState("");

  const genresDisponibles = useMemo(() => {
    const setGenres = new Set(films.map((f) => f.genre).filter(Boolean));
    return Array.from(setGenres);
  }, [films]);

  if (loading) {
    return <p>Chargement des films...</p>;
  }

  if (error) {
    return <p>Erreur : {error}</p>;
  }

  const filmsFiltres = films.filter((film) => {
    const matchTitre = (film.titre || "")
      .toLowerCase()
      .includes(rechercheTitre.toLowerCase());
    const matchGenre = !genreSelectionne || film.genre === genreSelectionne;
    return matchTitre && matchGenre;
  });

  return (
    <section className="films-page">
      <h2>Catalogue des films</h2>

      <div className="filtres-bar">
        <input
          type="text"
          placeholder="Rechercher par titre..."
          value={rechercheTitre}
          onChange={(e) => setRechercheTitre(e.target.value)}
        />
        <select
          value={genreSelectionne}
          onChange={(e) => setGenreSelectionne(e.target.value)}
        >
          <option value="">Tous les genres</option>
          {genresDisponibles.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {filmsFiltres.length === 0 ? (
        <p>Aucun film trouvé pour ces critères.</p>
      ) : (
        <div className="films-grid">
          {filmsFiltres.map((film) => (
            <MovieCard key={film.id} film={film} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Films;