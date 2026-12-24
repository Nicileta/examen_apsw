import React, { useState } from 'react'
import { Link, NavLink, Routes, Route } from 'react-router-dom'
import { Landmark } from 'lucide-react'
import Catalog from './Catalog'
import Details from './Details'
import Favorites from './Favorites'

function Guide() {
  return <>
    <h1>Ghid de utilizare</h1>
    <ol>
      <li>Caută un serviciu după titlu sau alege o categorie.</li>
      <li>Deschide fișa serviciului pentru a verifica taxa, termenul și actele necesare.</li>
      <li>Revino la catalog pentru a consulta alt serviciu.</li>
    </ol>
    <Link to="/">Vezi serviciile</Link>
  </>
}

export default function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('civic-favorites') || '[]')
      return Array.isArray(saved) ? [...new Set(saved)] : []
    } catch {
      return []
    }
  })

  function toggleFavorite(id) {
    setFavorites(current => {
      const next = current.includes(id) ? current.filter(item => item !== id) : [...current, id]
      localStorage.setItem('civic-favorites', JSON.stringify(next))
      return next
    })
  }

  return <>
    <header>
      <div className="wrap bar">
        <Link className="brand" to="/"><Landmark size={32}/>Civic</Link>
        <nav>
          <NavLink to="/" end>Servicii</NavLink>
          <NavLink to="/favorite">Favorite ({favorites.length})</NavLink>
          <NavLink to="/ghid">Ghid</NavLink>
        </nav>
      </div>
    </header>
    <main className="wrap">
      <Routes>
        <Route path="/" element={<Catalog favorites={favorites} onToggleFavorite={toggleFavorite} />} />
        <Route path="/favorite" element={<Favorites favorites={favorites} onToggleFavorite={toggleFavorite} />} />
        <Route path="/ghid" element={<Guide />} />
        <Route path="/servicii/:id" element={<Details />} />
        <Route path="*" element={<><h1>Pagină inexistentă</h1><Link to="/">Înapoi la servicii</Link></>} />
      </Routes>
    </main>
    <footer className="wrap">Civic • Portal guvernamental fictiv pentru exerciții didactice. Toate datele sunt simulate.</footer>
  </>
}
