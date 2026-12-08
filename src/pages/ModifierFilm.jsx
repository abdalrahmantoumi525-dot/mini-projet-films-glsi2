import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";
import MovieForm from "../components/MovieForm";

function ModifierFilm() {
  const { id } = useParams();
  const { films, loading, modifierFilm } = useContext(MovieContext);
  const navigate = useNavigate();

  if (loading) {
    return <p>Chargement...</p>;
  }

  const film = films.find((f) => String(f.id) === String(id));

  if (!film) {
    return <p>Film introuvable</p>;
  }

  async function handleModifier(filmModifie) {
    await modifierFilm(film.id, filmModifie);
    navigate(`/films/${film.id}`);
  }

  return (
    <section className="form-page">
      <h2>Modifier le film</h2>
      <MovieForm
        key={film.id}
        filmInitial={film}
        onSubmit={handleModifier}
        texteBouton="Enregistrer les modifications"
      />
    </section>
  );
}

export default ModifierFilm;