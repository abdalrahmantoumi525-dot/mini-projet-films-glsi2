import { useEffect, useState } from "react";
import { MovieContext } from "./MovieContext";
import {
  getMovies,
  addMovie,
  updateMovie,
  deleteMovie,
} from "../services/movieService";

export function MovieProvider({ children }) {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [favorisIds, setFavorisIds] = useState(() => {
    try {
      const saved = localStorage.getItem("favoris_films");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favoris_films", JSON.stringify(favorisIds));
  }, [favorisIds]);

  useEffect(() => {
    async function chargerFilms() {
      try {
        setError(null);
        const data = await getMovies();
        setFilms(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    chargerFilms();
  }, []);

  async function ajouterFilm(nouveauFilm) {
    try {
      setError(null);
      const cree = await addMovie(nouveauFilm);
      setFilms((prev) => [...prev, cree]);
      return cree;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function modifierFilm(id, filmModifie) {
    try {
      setError(null);
      const maj = await updateMovie(id, filmModifie);
      setFilms((prev) =>
        prev.map((f) => (String(f.id) === String(id) ? maj : f))
      );
      return maj;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function supprimerFilm(id) {
    try {
      setError(null);
      await deleteMovie(id);
      setFilms((prev) => prev.filter((f) => String(f.id) !== String(id)));
      setFavorisIds((prev) =>
        prev.filter((favId) => String(favId) !== String(id))
      );
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  function toggleFavori(id) {
    setFavorisIds((prev) =>
      prev.some((favId) => String(favId) === String(id))
        ? prev.filter((favId) => String(favId) !== String(id))
        : [...prev, id]
    );
  }

  function estFavori(id) {
    return favorisIds.some((favId) => String(favId) === String(id));
  }

  return (
    <MovieContext.Provider
      value={{
        films,
        loading,
        error,
        ajouterFilm,
        modifierFilm,
        supprimerFilm,
        favorisIds,
        toggleFavori,
        estFavori,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}