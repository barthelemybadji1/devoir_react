export default function FilmCard({ film, estFavori, onToggleFavori, onSupprimer }) {
  return (
    <div className="card h-100 border-0 shadow-sm">
      <img
        src={film.image}
        className="card-img-top film-affiche"
        alt={`Affiche de ${film.titre}`}
      />
      <div className="card-body">
        <h6 className="card-title fw-bold mb-1">{film.titre}</h6>
        <div className="text-muted small">{film.realisateur}</div>
        <div className="small">{film.annee} · {film.genre}</div>
        <div className="small mb-3">
          <i className="bi bi-star-fill text-warning me-1"></i>
          {film.note}/10
        </div>
        <div className="d-flex justify-content-between">
          <button
            type="button"
            className={`btn btn-sm ${estFavori ? 'btn-outline-danger' : 'btn-outline-secondary'}`}
            onClick={() => onToggleFavori(film.id)}
          >
            <i className={`bi ${estFavori ? 'bi-heart-fill text-danger' : 'bi-heart'} me-1`}></i>
            Favori
          </button>
          <button
            type="button"
            className="btn btn-sm btn-danger"
            onClick={() => onSupprimer(film.id)}
          >
            <i className="bi bi-trash me-1"></i>
            Supprimer
          </button>
        </div>
      </div>
    </div>
  )
}
