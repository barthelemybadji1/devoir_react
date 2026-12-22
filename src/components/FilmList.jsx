import FilmCard from './FilmCard.jsx'

export default function FilmList({ films, favoris, onToggleFavori, onSupprimer, messageVide }) {
  if (films.length === 0) {
    return <div className="alert alert-light border text-center">{messageVide}</div>
  }

  return (
    <div className="row g-4">
      {films.map((film) => (
        <div className="col-12 col-sm-6 col-lg-3" key={film.id}>
          <FilmCard
            film={film}
            estFavori={favoris.includes(film.id)}
            onToggleFavori={onToggleFavori}
            onSupprimer={onSupprimer}
          />
        </div>
      ))}
    </div>
  )
}
