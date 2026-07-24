import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './ArmouryPage.css'
import woodlandImage from '../home/woodland-n.jpg'

// Import local assets from the armoury folder
import bulletsImg from './bullets.jpg'
import gearsImg from './gears.jpg'
import weaponsImg from './weapons.jpg'
import sandImg from './sand.jpg'

const armourySections = [
  {
    id: 'weapons',
    title: 'Weapons',
    description: 'Precision rifles, tactical sidearms, and field-ready systems.',
    bgImage: weaponsImg,
    defaultSub: 'SMGs'
  },
  {
    id: 'ammunition',
    title: 'Ammunition',
    description: 'High-performance rounds for training, defense, and tactical use.',
    bgImage: bulletsImg,
    defaultSub: 'low calibur rounds'
  },
  {
    id: 'gears',
    title: 'Gears',
    description: 'Protective gear, loadouts, optics, and mission essentials.',
    bgImage: gearsImg,
    defaultSub: 'BDUs'
  },
]

function ArmouryPage({ onNavigate, onSelectProduct, cartCount, onOpenCart }) {
  return (
    <div className="armoury-shell" style={{ backgroundImage: `linear-gradient(135deg, rgba(10,12,8,0.7), rgba(20,24,18,0.85)), url(${woodlandImage})` }}>
      <Navbar
        activePage="armoury"
        onNavigate={onNavigate}
        onSelectProduct={onSelectProduct}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
      />

      <main className="armoury-main">
        {/* Top panel with Sand Camo background */}
        <section
          className="armoury-hero"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(42, 38, 28, 0.75), rgba(77, 70, 52, 0.72)), url(${sandImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <p className="hero-tag">OPERATIONAL STOCK</p>
          <h1>CHOOSE YOUR DEPLOYMENT SUPPLIES WITH PRECISION</h1>
          <p>
            Browse our classified selection of weapons, military-grade gear, and high-performance 
            ammunition rounds. Sourced under strict FFL standards for dependable field deployment.
          </p>
        </section>

        {/* Card Grid with blurred background images */}
        <section className="armoury-grid">
          {armourySections.map((item) => (
            <article key={item.title} className="armoury-card">
              {/* Blurred background image layer */}
              <div
                className="card-bg-blur"
                style={{ backgroundImage: `url(${item.bgImage})` }}
              />
              <div className="card-tint-overlay" />
              
              {/* Card Content layer */}
              <div className="card-content-box">
                <div className="card-accent" />
                <h2>{item.title.toUpperCase()}</h2>
                <p>{item.description}</p>
                <button
                  type="button"
                  className="card-visit-btn"
                  onClick={() => onNavigate(item.id, item.defaultSub)}
                >
                  VISIT REGISTRY
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}

export default ArmouryPage
