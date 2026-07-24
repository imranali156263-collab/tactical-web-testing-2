import React from 'react'
import './Footer.css'

function Footer({ onNavigate }) {
  const handleLinkClick = (e, page, sub = '') => {
    e.preventDefault()
    onNavigate?.(page, sub)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer-shell">
      <div className="footer-panel">
        <div className="footer-branding">
          <p className="footer-kicker">BLACKLINE TACTICAL OPERATIONS</p>
          <h2>Mission-ready gear. Delivered with military precision.</h2>
          <p className="footer-copyright">
            © {new Date().getFullYear()} Blackline Defense Inc. All rights reserved. Secured under FFL regulations.
          </p>
        </div>

        <div className="footer-sections-grid">
          <div className="footer-link-group">
            <h4>NAVIGATION</h4>
            <a href="#home" onClick={(e) => handleLinkClick(e, 'home')}>Base Operations</a>
            <a href="#armoury" onClick={(e) => handleLinkClick(e, 'armoury')}>Armoury Depot</a>
            <a href="#weapons" onClick={(e) => handleLinkClick(e, 'weapons', 'SMGs')}>Weapons Section</a>
            <a href="#gears" onClick={(e) => handleLinkClick(e, 'gears', 'BDUs')}>Gears Section</a>
            <a href="#ammo" onClick={(e) => handleLinkClick(e, 'ammunition', 'low calibur rounds')}>Ammunition Section</a>
          </div>

          <div className="footer-link-group">
            <h4>COMPLIANCE</h4>
            <a href="#mission" onClick={(e) => handleLinkClick(e, 'our-mission')}>Our Mission</a>
            <a href="#license" onClick={(e) => handleLinkClick(e, 'license')}>Licensing & FFL Log</a>
            <a href="#terms" onClick={(e) => handleLinkClick(e, 'license')}>Terms of Deployment</a>
            <a href="#privacy" onClick={(e) => handleLinkClick(e, 'license')}>Security Clearance Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
