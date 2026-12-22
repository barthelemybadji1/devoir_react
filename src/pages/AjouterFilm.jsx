import { useState } from "react";
import { useNavigate } from "react-router-dom";

const IMAGE_PAR_DEFAUT = "https://placehold.co/300x400?text=Film";

const formulaireVide = {
  titre: "",
  realisateur: "",
  annee: "",
  note: "",
  genre: "",
  image: "",
};

function AjouterFilm({ onAjouter }) {
  const navigate = useNavigate();
  const [formulaire, setFormulaire] = useState(formulaireVide);

  // Met à jour le champ modifié (name = clé de l'objet formulaire)
  const handleChange = (e) => {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onAjouter({
      titre: formulaire.titre.trim(),
      realisateur: formulaire.realisateur.trim(),
      annee: Number(formulaire.annee),
      genre: formulaire.genre,
      note: Number(formulaire.note),
      image: formulaire.image.trim() || IMAGE_PAR_DEFAUT,
    });

    setFormulaire(formulaireVide); // le formulaire est réinitialisé
    navigate("/films");            // le nouveau film apparaît dans la liste
  };

  const handleReset = () => {
    setFormulaire(formulaireVide);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h2 className="mb-4">Ajouter un film</h2>
        <form className="card card-body shadow-sm" onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Titre *</label>
            <input className="form-control" name="titre" value={formulaire.titre} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Réalisateur *</label>
            <input className="form-control" name="realisateur" value={formulaire.realisateur} onChange={handleChange} required />
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Année *</label>
              <input type="number" min="1888" max="2100" className="form-control" name="annee" value={formulaire.annee} onChange={handleChange} required />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Note sur 10 *</label>
              <input type="number" min="0" max="10" className="form-control" name="note" value={formulaire.note} onChange={handleChange} required />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Genre *</label>
            <select className="form-select" name="genre" value={formulaire.genre} onChange={handleChange} required>
              <option value="">Choisir un genre</option>
              <option>Action</option>
              <option>Comédie</option>
              <option>Drame</option>
              <option>Romance</option>
              <option>Science-fiction</option>
              <option>Thriller</option>
              <option>Animation</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="form-label">URL de l'affiche (facultatif)</label>
            <input type="url" className="form-control" name="image" placeholder="https://..." value={formulaire.image} onChange={handleChange} />
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-primary" type="submit">Enregistrer</button>
            <button className="btn btn-secondary" type="button" onClick={handleReset}>Réinitialiser</button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default AjouterFilm;
