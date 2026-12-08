import { useContext } from "react";
import { Link } from "react-router-dom";
import { MovieContext } from "../context/MovieContext";
import "./Navbar.css";

function Navbar() {
  const { favorisIds } = useContext(MovieContext);

  return (
    <nav className="navbar">
      <Link to="/">Accueil</Link>
      <Link to="/films">Films</Link>
      <Link to="/films/ajouter">Ajouter un film</Link>
      <Link to="/favoris">Favoris ({favorisIds.length})</Link>
    </nav>
  );
}

export default Navbar;