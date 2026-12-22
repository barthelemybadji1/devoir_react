# CINÉ+ — Gestion de films (React JS) (Vite + React Router DOM + Bootstrap)

## Lancer le projet
```bash
npm install
npm run dev
```
Puis ouvrir http://localhost:5173

## Routes (sans paramètres dynamiques)
| Route      | Page                    |
|------------|-------------------------|
| `/`        | Accueil                 |
| `/films`   | Liste des films         |
| `/ajouter` | Ajouter un film         |
| `/favoris` | Liste des films favoris |

## Structure
- `src/App.jsx` : états (`useState`) + routes
- `src/components/` : `Navbar`, `FilmCard`, `FilmList`
- `src/pages/` : `Accueil`, `Films`, `AjouterFilm`, `Favoris`
