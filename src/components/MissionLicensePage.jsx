import React, { useState } from 'react'
import './MissionLicensePage.css'

function MissionLicensePage({ initialTab = 'mission' }) {
  const [activeTab, setActiveTab] = useState(initialTab)

  return (
    <div className="dossier-shell">
      <div className="dossier-container">
        <div className="dossier-tabs">
          <button
            type="button"
            className={`dossier-tab-btn ${activeTab === 'mission' ? 'active' : ''}`}
            onClick={() => setActiveTab('mission')}
          >
            I. OPERATION MISSION LOG
          </button>
          <button
            type="button"
            className={`dossier-tab-btn ${activeTab === 'license' ? 'active' : ''}`}
            onClick={() => setActiveTab('license')}
          >
            II. REGULATORY LICENSING & COMPLIANCE
          </button>
        </div>

        <div className="dossier-paper">
          <div className="paper-stamp">CLASSIFIED</div>
          
          {activeTab === 'mission' ? (
            <div className="dossier-section animate-fade">
              <span className="dossier-header-badge">MISSION LOG // DEP-2026</span>
              <h1>OUR MISSION: SYSTEM COMPOSURE & READINESS</h1>
              <p className="dossier-kicker-text">
                "To equip and prepare responsible operators with field-ready weapons, ammunition, and 
                survival systems. Built for the boundaries of conflict, engineered for absolute reliability."
              </p>

              <div className="dossier-content-body">
                <h3>1. THE CORE RESOLUTION</h3>
                <p>
                  In a rapidly evolving global theatre, personal defense, self-reliance, and operational readiness 
                  are not merely choices—they are core duties. Blackline Defense was founded with a singular directive: 
                  to bypass bloated supply chains and provide premium, combat-grade hardware directly to citizens, 
                  first responders, and safety personnel at fair, tactical pricing.
                </p>

                <h3>2. ENGINEERING SPECIFICATIONS</h3>
                <p>
                  Every weapon in our registry, every grain of powder in our rounds, and every fiber of Kevlar in our 
                  shields has undergone rigorous field simulation testing. We hold zero-tolerance thresholds for failure. 
                  If a firearm does not chamber cleanly under mud, water, or extreme cold, it is purged from our inventory.
                </p>

                <h3>3. SECURING FREEDOM</h3>
                <p>
                  We believe that the capacity for self-protection is a fundamental right. Our goal is to empower you 
                  to secure your own perimeter, protect your families, and maintain defense composure, just as intended. 
                  We stand by the philosophy that a prepared community is a secure community.
                </p>

                <div className="tactical-signature">
                  <div className="sig-line" />
                  <p>COMMANDING CHIEF OF LOGISTICS</p>
                  <p>BLACKLINE OPERATIONS DEFENSE DEPT</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="dossier-section animate-fade">
              <span className="dossier-header-badge">FEDERAL STATUS // LIC-90184</span>
              <h1>REGULATORY COMPLIANCE & LEGAL INVENTORY</h1>
              
              <div className="dossier-content-body">
                <div className="compliance-warning-box">
                  <strong>ATTENTION ALL CLIENTS:</strong> All firearms purchased on this system must be transferred 
                  to a verified Federal Firearms License (FFL) dealer in your district. Class III weapons (Automatic and Suppressors) 
                  require NFA tax stamps and appropriate local registration.
                </div>

                <h3>1. FEDERAL FIREARMS LICENSES (FFL)</h3>
                <table className="dossier-table">
                  <thead>
                    <tr>
                      <th>LICENSE TYPE</th>
                      <th>REGISTRATION ID</th>
                      <th>STATUS</th>
                      <th>JURISDICTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Class 01 - Dealer/Gunsmith</td>
                      <td>FFL-1-84-099-01-26-89101</td>
                      <td><span className="table-badge active">ACTIVE</span></td>
                      <td>Federal / State Registry</td>
                    </tr>
                    <tr>
                      <td>Class 07 - Manufacturer of Firearms</td>
                      <td>FFL-1-84-099-07-26-44910</td>
                      <td><span className="table-badge active">ACTIVE</span></td>
                      <td>Production Facility Sector 4</td>
                    </tr>
                    <tr>
                      <td>Class 11 - Importer of Class III NFA</td>
                      <td>FFL-1-84-099-11-26-11309</td>
                      <td><span className="table-badge active">ACTIVE</span></td>
                      <td>Customs Import Division</td>
                    </tr>
                  </tbody>
                </table>

                <h3>2. AMMUNITION TRANSPORT RESTRICTIONS</h3>
                <p>
                  We comply fully with Department of Transportation (DOT) ORM-D and Hazard Class 1.4S shipping mandates. 
                  Ammunition orders are shipped exclusively via ground courier services. We cannot ship ammunition to post office 
                  boxes, international sectors, or jurisdictions where restricted (e.g., Chicago, Massachusetts, and parts of New York/California).
                </p>

                <h3>3. END USER WAIVER AGREEMENT</h3>
                <p>
                  By completing any purchase, the user certifies that they are at least 21 years of age, have no criminal 
                  records preventing firearm ownership, and are fully compliant with all local, state, and federal gun control laws. 
                  Blackline Defense assumes no liability for the deployment, misuse, or mechanical adjustments of products purchased 
                  from this platform. Use under proper safety protocols at all times.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MissionLicensePage
