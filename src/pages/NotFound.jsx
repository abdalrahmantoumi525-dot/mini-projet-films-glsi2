import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <section className="not-found-page">
      <h1>404</h1>
      <p>Page introuvable</p>
      <Link to="/">Retour à l&apos;accueil</Link>
    </section>
  );
}

export default NotFound;