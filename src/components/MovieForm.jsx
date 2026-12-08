import { useState } from "react";
import "./MovieForm.css";

const GENRES = [
  "Action",
  "Aventure",
  "Comédie",
  "Drame",
  "Horreur",
  "Science-fiction",
  "Thriller",
  "Animation",
  "Documentaire",
];

function estUrlValide(url) {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function validerChamps(valeurs) {
  const erreurs = {};
  const anneeActuelle = new Date().getFullYear();

  if (!valeurs.titre.trim()) {
    erreurs.titre = "Le titre est obligatoire.";
  }

  if (!valeurs.realisateur.trim()) {
    erreurs.realisateur = "Le réalisateur est obligatoire.";
  }

  if (!valeurs.genre.trim()) {
    erreurs.genre = "La sélection d'un genre est obligatoire.";
  }

  const annee = Number(valeurs.annee);
  if (
    valeurs.annee === "" ||
    Number.isNaN(annee) ||
    !Number.isInteger(annee) ||
    annee < 1888 ||
    annee > anneeActuelle
  ) {
    erreurs.annee = `L'année doit être comprise entre 1888 et ${anneeActuelle}.`;
  }

  const duree = Number(valeurs.duree);
  if (valeurs.duree === "" || Number.isNaN(duree) || duree <= 0) {
    erreurs.duree = "La durée doit être un nombre strictement positif.";
  }

  const note = Number(valeurs.note);
  if (valeurs.note === "" || Number.isNaN(note) || note < 0 || note > 10) {
    erreurs.note = "La note doit être comprise entre 0 et 10.";
  }

  if (!valeurs.affiche.trim() || !estUrlValide(valeurs.affiche)) {
    erreurs.affiche = "Veuillez saisir une URL d'image valide (http ou https).";
  }

  return erreurs;
}

function MovieForm({ filmInitial = null, onSubmit, texteBouton = "Valider" }) {
  const [valeurs, setValeurs] = useState({
    titre: filmInitial?.titre ?? "",
    realisateur: filmInitial?.realisateur ?? "",
    genre: filmInitial?.genre ?? "",
    annee: filmInitial?.annee ?? "",
    duree: filmInitial?.duree ?? "",
    note: filmInitial?.note ?? "",
    affiche: filmInitial?.affiche ?? "",
  });

  const [erreurs, setErreurs] = useState({});
  const [erreurGlobale, setErreurGlobale] = useState(null);
  const [enCours, setEnCours] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setValeurs((prev) => ({ ...prev, [name]: value }));
    if (erreurs[name]) {
      setErreurs((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErreurGlobale(null);

    const nouvellesErreurs = validerChamps(valeurs);
    setErreurs(nouvellesErreurs);

    if (Object.keys(nouvellesErreurs).length > 0) {
      return;
    }

    const payload = {
      titre: valeurs.titre.trim(),
      realisateur: valeurs.realisateur.trim(),
      genre: valeurs.genre,
      annee: Number(valeurs.annee),
      duree: Number(valeurs.duree),
      note: Number(valeurs.note),
      affiche: valeurs.affiche.trim(),
    };

    try {
      setEnCours(true);
      await onSubmit(payload);
    } catch (err) {
      setErreurGlobale(err.message || "Erreur lors de l'enregistrement.");
    } finally {
      setEnCours(false);
    }
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit} noValidate>
      {erreurGlobale && <p className="form-error">{erreurGlobale}</p>}

      <div className="form-group">
        <label htmlFor="titre">Titre *</label>
        <input id="titre" name="titre" type="text" value={valeurs.titre} onChange={handleChange} />
        {erreurs.titre && <span className="field-error">{erreurs.titre}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="realisateur">Réalisateur *</label>
        <input id="realisateur" name="realisateur" type="text" value={valeurs.realisateur} onChange={handleChange} />
        {erreurs.realisateur && <span className="field-error">{erreurs.realisateur}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="genre">Genre *</label>
        <select id="genre" name="genre" value={valeurs.genre} onChange={handleChange}>
          <option value="">-- Sélectionner un genre --</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        {erreurs.genre && <span className="field-error">{erreurs.genre}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="annee">Année de sortie *</label>
        <input id="annee" name="annee" type="number" value={valeurs.annee} onChange={handleChange} />
        {erreurs.annee && <span className="field-error">{erreurs.annee}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="duree">Durée (minutes) *</label>
        <input id="duree" name="duree" type="number" value={valeurs.duree} onChange={handleChange} />
        {erreurs.duree && <span className="field-error">{erreurs.duree}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="note">Note (sur 10) *</label>
        <input id="note" name="note" type="number" step="0.1" value={valeurs.note} onChange={handleChange} />
        {erreurs.note && <span className="field-error">{erreurs.note}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="affiche">Affiche (URL) *</label>
        <input id="affiche" name="affiche" type="url" value={valeurs.affiche} onChange={handleChange} />
        {erreurs.affiche && <span className="field-error">{erreurs.affiche}</span>}
      </div>

      <button type="submit" disabled={enCours}>
        {enCours ? "Enregistrement..." : texteBouton}
      </button>
    </form>
  );
}

export default MovieForm;