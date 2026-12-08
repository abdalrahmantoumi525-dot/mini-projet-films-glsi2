import { useContext } from "react";
import { Link } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";
import "./MovieCard.css";

function MovieCard({ film }) {
  const { estFavori, toggleFavori } = useContext(MovieContext);
  const favori = estFavori(film.id);

  return (
    <article className="movie-card">
      <img
        src={film.affiche}
        alt={`Affiche de ${film.titre}`}
        className="movie-card-img"
      />
      <div className="movie-card-content">
        <h3>{film.titre}</h3>
        <p><strong>Genre :</strong> {film.genre}</p>
        <p><strong>Année :</strong> {film.annee}</p>
        <p><strong>Note :</strong> {film.note} / 10</p>

        <div className="movie-card-actions">
          <Link to={`/films/${film.id}`} className="btn-details">
            Voir les détails
          </Link>
          <button
            type="button"
            className={`btn-favori ${favori ? "actif" : ""}`}
            onClick={() => toggleFavori(film.id)}
            aria-label={favori ? "Retirer des favoris" : "Ajouter aux favoris"}
          >
            {favori ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;