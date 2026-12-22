import { Link, useLocation } from 'react-router-dom'

const liens = [
  { chemin: '/', libelle: 'Accueil' },
  { chemin: '/films', libelle: 'Films' },
  { chemin: '/ajouter', libelle: 'Ajouter' },
  { chemin: '/favoris', libelle: 'Favoris' },
]

export default function Navbar({ nbFavoris }) {
  const { pathname } = useLocation()

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <span className="brand-c">C</span>INÉ+
        </Link>
        <ul className="navbar-nav ms-auto">
          {liens.map((lien) => (
            <li className="nav-item" key={lien.chemin}>
              <Link
                to={lien.chemin}
                className={`nav-link ${pathname === lien.chemin ? 'active' : ''}`}
              >
                {lien.libelle}
                {lien.chemin === '/favoris' && (
                  <span className="badge bg-warning text-dark ms-1">{nbFavoris}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
