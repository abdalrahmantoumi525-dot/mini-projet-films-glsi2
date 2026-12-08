import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";
import MovieForm from "../components/MovieForm";

function AjouterFilm() {
  const { ajouterFilm } = useContext(MovieContext);
  const navigate = useNavigate();

  async function handleAjouter(nouveauFilm) {
    await ajouterFilm(nouveauFilm);
    navigate("/films");
  }

  return (
    <section className="form-page">
      <h2>Ajouter un film</h2>
      <MovieForm onSubmit={handleAjouter} texteBouton="Ajouter le film" />
    </section>
  );
}

export default AjouterFilm;