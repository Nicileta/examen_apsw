import React from 'react'
import { Link } from 'react-router-dom'
import { services } from './services'
import ServiceCard from './ServiceCard'

export default function Favorites({ favorites, onToggleFavorite }) {
  const savedServices = services.filter(service => favorites.includes(service.id))

  return <>
    <section className="hero">
      <small>COLECȚIA TA</small>
      <h1>Servicii favorite</h1>
      <p>Serviciile pe care le-ai salvat pentru a le găsi mai ușor.</p>
    </section>
    <h2>Favorite ({savedServices.length})</h2>
    {!savedServices.length ? (
      <p>Nu ai salvat încă niciun serviciu. <Link to="/">Explorează catalogul</Link></p>
    ) : (
      <div className="grid">
        {savedServices.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
            isFavorite
            onToggleFavorite={() => onToggleFavorite(service.id)}
          />
        ))}
      </div>
    )}
  </>
}
