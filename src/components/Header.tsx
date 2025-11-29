import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { categories } from '../data/articles'
import './Header.css'

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">◆</span>
          <span className="logo-text">Кириллов News</span>
        </Link>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Главная
          </Link>
          {categories.map(category => (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className={`nav-link ${location.pathname === `/category/${category.id}` ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {category.name}
            </Link>
          ))}
        </nav>

        <button 
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

