import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <section className="home-page">
      <h1>CinéGLSI</h1>
      <p>
        Bienvenue sur votre plateforme de gestion de catalogue cinématographique.
        Consultez, recherchez, ajoutez et organisez vos films favoris.
      </p>
      <Link to="/films" className="btn-decouvrir">
        Découvrir les films
      </Link>
    </section>
  );
}

export default Home;