import FilmList from "../components/FilmList.jsx";

function Favoris({ films, favoris, onToggleFavori, onSupprimer }) {
  // Uniquement les films dont l'id est dans la liste des favoris
  const filmsFavoris = films.filter((film) => favoris.includes(film.id));

  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>

      <FilmList
        films={filmsFavoris}
        favoris={favoris}
        onToggleFavori={onToggleFavori}
        onSupprimer={onSupprimer}
        messageVide="Aucun film en favori pour le moment."
      />
    </div>
  );
}
export default Favoris;
