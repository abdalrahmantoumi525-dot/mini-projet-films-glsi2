const API_URL = "http://localhost:3000/movies";

export async function getMovies() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Erreur lors du chargement des films");
  }
  return await response.json();
}

export async function getMovieById(id) {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error("Film introuvable");
  }
  return await response.json();
}

export async function addMovie(movie) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie),
  });
  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout du film");
  }
  return await response.json();
}

export async function updateMovie(id, movie) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie),
  });
  if (!response.ok) {
    throw new Error("Erreur lors de la modification du film");
  }
  return await response.json();
}

export async function deleteMovie(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Erreur lors de la suppression du film");
  }
}