import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Accueil from './pages/Accueil.jsx'
import Films from './pages/Films.jsx'
import AjouterFilm from './pages/AjouterFilm.jsx'
import Favoris from './pages/Favoris.jsx'

const filmsInitiaux = [
  {
    id: 1,
    titre: "Inception",
    realisateur: "Christopher Nolan",
    annee: 2010,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Inception"
  },
  {
    id: 2,
    titre: "Titanic",
    realisateur: "James Cameron",
    annee: 1997,
    genre: "Romance",
    note: 8,
    image: "https://placehold.co/300x400?text=Titanic"
  },
  {
    id: 3,
    titre: "Avatar",
    realisateur: "James Cameron",
    annee: 2009,
    genre: "Science-fiction",
    note: 9,
    image: "https://placehold.co/300x400?text=Avatar"
  },
  {
    id: 4,
    titre: "The Dark Knight",
    realisateur: "Christopher Nolan",
    annee: 2008,
    genre: "Action",
    note: 10,
    image: "https://placehold.co/300x400?text=Dark+Knight"
  },
  {
    id: 5,
    titre: "Gladiator",
    realisateur: "Ridley Scott",
    annee: 2000,
    genre: "Action",
    note: 8,
    image: "https://placehold.co/300x400?text=Gladiator"
  }
];

export default function App() {
  // Tableau d'objets JavaScript géré avec useState
  const [films, setFilms] = useState(filmsInitiaux)
  // Identifiants des films mis en favoris
  const [favoris, setFavoris] = useState([])

  const ajouterFilm = (nouveauFilm) => {
    const nouvelId = films.length > 0 ? Math.max(...films.map((f) => f.id)) + 1 : 1
    setFilms([...films, { ...nouveauFilm, id: nouvelId }])
  }

  // Suppression avec slice() : on garde ce qui est avant et après le film
  const supprimerFilm = (id) => {
    const index = films.findIndex((f) => f.id === id)
    if (index === -1) return
    setFilms([...films.slice(0, index), ...films.slice(index + 1)])
    setFavoris(favoris.filter((favoriId) => favoriId !== id))
  }

  const toggleFavori = (id) => {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((favoriId) => favoriId !== id))
    } else {
      setFavoris([...favoris, id])
    }
  }

  const partage = {
    films,
    favoris,
    onToggleFavori: toggleFavori,
    onSupprimer: supprimerFilm,
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar nbFavoris={favoris.length} />
      <main className="container py-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<Accueil nbFilms={films.length} />} />
          <Route path="/films" element={<Films {...partage} />} />
          <Route path="/ajouter" element={<AjouterFilm onAjouter={ajouterFilm} />} />
          <Route path="/favoris" element={<Favoris {...partage} />} />
          <Route path="*" element={<Accueil nbFilms={films.length} />} />
        </Routes>
      </main>
      <footer className="bg-white border-top py-3 text-center text-muted small">
        CINÉ+ — Exercice de pratique React JS
      </footer>
    </div>
  )
}
