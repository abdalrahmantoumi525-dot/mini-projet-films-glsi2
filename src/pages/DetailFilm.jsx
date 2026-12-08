import { useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";
import "./DetailFilm.css";

function DetailFilm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { films, loading, error, supprimerFilm, estFavori, toggleFavori } =
    useContext(MovieContext);

  if (loading) {
    return <p>Chargement des détails...</p>;
  }

  if (error) {
    return <p>Erreur : {error}</p>;
  }

  const film = films.find((f) => String(f.id) === String(id));

  if (!film) {
    return (
      <section className="detail-film-page">
        <h2>Film introuvable</h2>
        <Link to="/films">Retour à la liste des films</Link>
      </section>
    );
  }

  async function handleSupprimer() {
    await supprimerFilm(film.id);
    navigate("/films");
  }

  const favori = estFavori(film.id);

  return (
    <section className="detail-film-page">
      <Link to="/films" className="retour-link">
        ← Retour aux films
      </Link>

      <h2>{film.titre}</h2>
      <img src={film.affiche} alt={`Affiche de ${film.titre}`} />

      <div className="detail-infos">
        <p><strong>Réalisateur :</strong> {film.realisateur}</p>
        <p><strong>Genre :</strong> {film.genre}</p>
        <p><strong>Année de sortie :</strong> {film.annee}</p>
        <p><strong>Durée :</strong> {film.duree} minutes</p>
        <p><strong>Note :</strong> {film.note} / 10</p>
      </div>

      <div className="detail-actions">
        <Link to={`/films/modifier/${film.id}`} className="btn-modifier">
          Modifier
        </Link>
        <button type="button" onClick={handleSupprimer} className="btn-supprimer">
          Supprimer
        </button>
        <button type="button" onClick={() => toggleFavori(film.id)}>
          {favori ? "Retirer des favoris ♥" : "Ajouter aux favoris ♡"}
        </button>
      </div>
    </section>
  );
}

export default DetailFilm;