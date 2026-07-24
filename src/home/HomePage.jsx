import { useMemo } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { products } from '../data/products'
import './HomePage.css'
import woodlandImage from './woodland-n.jpg'
import logoImage from '../armoury/logo.png'

const featuredGear = [
  { title: 'Tactical Rifle Kit', note: 'Precision optics and suppressor-ready platform.' },
  { title: 'Stormfield Vest', note: 'Armor-grade protection with modular loadout support.' },
  { title: 'Nightfall Scope', note: 'Low-light targeting engineered for field conditions.' },
]

function HomePage({ activePage, onNavigate, onSelectProduct, onAddToCart, onBuyNow, cartCount, onOpenCart }) {
  // Select stable random products for Hot Products and Top Selling sections using useMemo
  const hotProducts = useMemo(() => {
    // Shuffle copy and grab 4 items
    const shuffled = [...products].sort(() => 0.5 - Math.random())
    return shuffled.slice(0, 4)
  }, [])

  const topSellingProducts = useMemo(() => {
    // Filter high rating and grab 4 items
    const highRated = products.filter((p) => p.rating === 5)
    const shuffled = [...highRated].sort(() => 0.5 - Math.random())
    return shuffled.slice(0, 4)
  }, [])

  const renderStars = (rating) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={`star ${i <= rating ? 'filled' : ''}`}>
          ★
        </span>
      )
    }
    return stars
  }

  return (
    <div className="homepage-shell" style={{ backgroundImage: `linear-gradient(135deg, rgba(12, 20, 12, 0.2), rgba(255, 255, 255, 0.08)), url(${woodlandImage})` }}>
      <Navbar
        activePage="home"
        onNavigate={onNavigate}
        onSelectProduct={onSelectProduct}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
      />

      <main className="homepage-main">

        {/* Brand Logo Banner */}
        <div className="logo-banner-wrapper">
          <img
            src={logoImage}
            alt="I.Rouge's Armory — Weapons at your doorsteps"
            className="logo-banner-img"
          />
          <div className="logo-banner-vignette" />
        </div>

        <section className="hero-section">
          <div className="hero-copy">
            <p className="hero-tag">QUALITY EXCELLENCE</p>
            <h2>Military grade Weapons, gear, and survival systems built for the edge of conflict or perhaps for the self defence too just incase</h2>
            <p className="hero-text">
              It's the era of colonization all over again and everyone must need a weapon typically a firearm 
              to protect themselves. And that's exactly for what we're here to provide you weapons and combat gears in 
              an affordable price with free of cost shipping. WHAT ARE YOU 
              WAITING FOR ? get a weapon and earn yourself freedom just as our forefathers
              intended.
            </p>
            <div className="hero-actions">
              <button type="button" className="primary-btn" onClick={() => onNavigate('armoury')}>View Armoury Depot</button>
              <button type="button" className="secondary-btn" onClick={() => onNavigate('our-mission')}>Our Mission</button>
            </div>
          </div>

          <div className="hero-card">
            <div className="card-radar" />
            <p className="card-label">Live inventory</p>
            <h3 className='Gearss'>CLASSIFIED MILITARY GRADE PRODUCTS</h3>
            <p>Well functioning high quality weaponry • All kind of ammunition • Long lasting durable gears</p>
          </div>
        </section>

        {/* Hot Products Section */}
        <section className="home-products-section">
          <div className="section-header-tactical">
            <div className="tactical-accent-box" />
            <h3>[DOCK-1] HOT PRODUCTS // SYSTEM RECRUITS</h3>
          </div>
          <div className="home-products-grid">
            {hotProducts.map((p) => (
              <article key={p.id} className="home-product-card" onClick={() => onSelectProduct(p)}>
                <div className="product-card-top">
                  <span className={`stock-badge ${p.status === 'In Stock' ? 'in' : 'out'}`}>{p.status}</span>
                  <span className="product-category-label">{p.subCategory}</span>
                </div>
                <h4 className="product-name-title">{p.name}</h4>
                <div className="product-rating-stars">{renderStars(p.rating)}</div>
                
                <div className="product-pricing">
                  {p.originalPrice ? (
                    <div className="price-box">
                      <span className="current-price">${p.price}</span>
                      <span className="original-price">${p.originalPrice}</span>
                    </div>
                  ) : (
                    <span className="current-price">${p.price}</span>
                  )}
                </div>

                <div className="product-card-actions" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="card-add-btn"
                    disabled={p.status !== 'In Stock'}
                    onClick={() => onAddToCart(p)}
                  >
                    ADD TO BAG
                  </button>
                  <button
                    type="button"
                    className="card-buy-btn"
                    disabled={p.status !== 'In Stock'}
                    onClick={() => {
                      onAddToCart(p)
                      onBuyNow()
                    }}
                  >
                    BUY
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Top Selling Products Section */}
        <section className="home-products-section">
          <div className="section-header-tactical">
            <div className="tactical-accent-box gold" />
            <h3>[DOCK-2] TOP SELLING PRODUCTS // ELITE LOADOUT</h3>
          </div>
          <div className="home-products-grid">
            {topSellingProducts.map((p) => (
              <article key={p.id} className="home-product-card" onClick={() => onSelectProduct(p)}>
                <div className="product-card-top">
                  <span className={`stock-badge ${p.status === 'In Stock' ? 'in' : 'out'}`}>{p.status}</span>
                  <span className="product-category-label">{p.subCategory}</span>
                </div>
                <h4 className="product-name-title">{p.name}</h4>
                <div className="product-rating-stars">{renderStars(p.rating)}</div>
                
                <div className="product-pricing">
                  {p.originalPrice ? (
                    <div className="price-box">
                      <span className="current-price">${p.price}</span>
                      <span className="original-price">${p.originalPrice}</span>
                    </div>
                  ) : (
                    <span className="current-price">${p.price}</span>
                  )}
                </div>

                <div className="product-card-actions" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="card-add-btn"
                    disabled={p.status !== 'In Stock'}
                    onClick={() => onAddToCart(p)}
                  >
                    ADD TO BAG
                  </button>
                  <button
                    type="button"
                    className="card-buy-btn"
                    disabled={p.status !== 'In Stock'}
                    onClick={() => {
                      onAddToCart(p)
                      onBuyNow()
                    }}
                  >
                    BUY
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="feature-grid" id="arsenal">
          {featuredGear.map((item) => (
            <article key={item.title} className="feature-card">
              <div className="card-accent" />
              <h3>{item.title}</h3>
              <p>{item.note}</p>
            </article>
          ))}
        </section>

        <section className="info-panel" id="intel">
          <div>
            <p className="hero-tag">FIELD INTELLIGENCE</p>
            <h3>Designed for operators who demand reliability under pressure.</h3>
          </div>
          <p>
            Every unit is selected for durability, concealment, and tactical performance in hostile environments.
          </p>
        </section>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}

export default HomePage
