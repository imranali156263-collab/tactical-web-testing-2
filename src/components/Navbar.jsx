import { useState, useRef, useEffect, useCallback } from 'react'
import { products } from '../data/products'
import './Navbar.css'

function Navbar({ activePage, activeSub, onNavigate, onSelectProduct, cartCount, onOpenCart }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(true)
  const searchRef = useRef(null)

  // Close search suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    if (value.trim().length > 0) {
      const filtered = products.filter(
        (p) =>
          p.name.toLowerCase().includes(value.toLowerCase()) ||
          p.subCategory.toLowerCase().includes(value.toLowerCase())
      )
      setSuggestions(filtered.slice(0, 8)) // limit to 8 suggestions
      setShowSuggestions(true)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (product) => {
    setSearchQuery('')
    setShowSuggestions(false)
    // Navigate to appropriate section and sub-category
    onNavigate(product.category, product.subCategory)
    // Open product modal
    onSelectProduct(product)
  }

  const handleNavClick = (page, sub = '') => {
    onNavigate(page, sub)
    setMobileMenuOpen(false)
  }

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev
      if (next) {
        document.body.classList.remove('light-theme')
      } else {
        document.body.classList.add('light-theme')
      }
      return next
    })
  }, [])

  return (
    <header className="navbar-shell">
      <div className="navbar-top-row">
        <div className="navbar-brand" onClick={() => handleNavClick('home')}>
          <span className="brand-badge">☠</span>
          <div>
            <p className="brand-kicker">BLACKLINE DEFENSE</p>
            <h1>TACTICAL SUPPLY DEPOT</h1>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="navbar-search-container" ref={searchRef}>
          <div className="search-input-wrapper">
            <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search Weapons, Ammo, Armor..."
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => searchQuery.trim() && setShowSuggestions(true)}
            />
          </div>

          {showSuggestions && suggestions.length > 0 && (
            <ul className="search-suggestions-dropdown">
              {suggestions.map((p) => (
                <li key={p.id} onClick={() => handleSuggestionClick(p)} className="suggestion-item">
                  <div className="suggestion-info">
                    <span className="suggestion-name">{p.name}</span>
                    <span className="suggestion-tag">{p.subCategory}</span>
                  </div>
                  <span className="suggestion-price">${p.price}</span>
                </li>
              ))}
            </ul>
          )}
          {showSuggestions && searchQuery.trim() && suggestions.length === 0 && (
            <div className="search-suggestions-dropdown no-results">
              No matching tactical items found.
            </div>
          )}
        </div>

        {/* Action icons */}
        <div className="navbar-actions">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="theme-icon">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="theme-icon">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>

          <button type="button" className="cart-trigger-btn" onClick={onOpenCart} aria-label="Open gear bag">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="cart-svg-icon">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {cartCount > 0 && <span className="cart-badge-count">{cartCount}</span>}
          </button>

          <button
            type="button"
            className={`mobile-menu-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
          </button>
        </div>
      </div>

      {/* Primary Navigation Links */}
      <nav className={`navbar-links-row ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <button
          type="button"
          className={`nav-btn ${activePage === 'home' ? 'active' : ''}`}
          onClick={() => handleNavClick('home')}
        >
          OPERATIONS BASE (HOME)
        </button>
        
        <button
          type="button"
          className={`nav-btn ${activePage === 'armoury' ? 'active' : ''}`}
          onClick={() => handleNavClick('armoury')}
        >
          ARMOURY OVERVIEW
        </button>

        <button
          type="button"
          className={`nav-btn ${activePage === 'weapons' ? 'active' : ''}`}
          onClick={() => handleNavClick('weapons', 'SMGs')}
        >
          WEAPONS
        </button>

        <button
          type="button"
          className={`nav-btn ${activePage === 'gears' ? 'active' : ''}`}
          onClick={() => handleNavClick('gears', 'BDUs')}
        >
          GEARS
        </button>

        <button
          type="button"
          className={`nav-btn ${activePage === 'ammunition' ? 'active' : ''}`}
          onClick={() => handleNavClick('ammunition', 'low calibur rounds')}
        >
          AMMUNITION
        </button>

        <button
          type="button"
          className={`nav-btn ${activePage === 'our-mission' ? 'active' : ''}`}
          onClick={() => handleNavClick('our-mission')}
        >
          OUR MISSION
        </button>

        <button
          type="button"
          className={`nav-btn ${activePage === 'license' ? 'active' : ''}`}
          onClick={() => handleNavClick('license')}
        >
          LICENSING & FFL
        </button>
      </nav>
    </header>
  )
}

export default Navbar
