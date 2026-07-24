import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { products } from '../data/products'
import './SubCategoryPage.css'
import woodlandImage from '../home/woodland-n.jpg'

// List of subcategories mapped by parent category
const subCategoryMap = {
  weapons: ['SMGs', 'ARS', 'Snipers', 'Hunting rifles', 'handguns', 'Machine-Guns'],
  gears: ['BDUs', 'Helmets', 'vests', 'gloves', 'Utilities', 'extras'],
  ammunition: ['low calibur rounds', 'high calibur rounds', 'special'],
}

// User-friendly display names for headers
const categoryDisplayNames = {
  weapons: 'TACTICAL WEAPONS REGISTRY',
  gears: 'MILITARY GEAR & APPAREL INVENTORY',
  ammunition: 'MUNITIONS & AMMUNITION ARCHIVE',
}

function SubCategoryPage({
  category,
  activeSubCategory,
  onNavigate,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
  cartCount,
  onOpenCart,
}) {
  const subCategories = subCategoryMap[category] || []
  
  // Filter products by category and active subcategory
  const filteredProducts = products.filter(
    (p) => p.category === category && p.subCategory.toLowerCase() === activeSubCategory.toLowerCase()
  )

  const handleSubTabClick = (sub) => {
    onNavigate(category, sub)
  }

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
    <div className="subcat-shell" style={{ backgroundImage: `linear-gradient(135deg, rgba(8,12,8,0.78), rgba(20,24,18,0.92)), url(${woodlandImage})` }}>
      <Navbar
        activePage={category}
        activeSub={activeSubCategory}
        onNavigate={onNavigate}
        onSelectProduct={onSelectProduct}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
      />

      <main className="subcat-main">
        {/* Category Header */}
        <section className="subcat-header-block">
          <p className="subcat-kicker">CLASSIFIED STOCK DEPLOYMENT</p>
          <h1>{categoryDisplayNames[category] || category.toUpperCase()}</h1>
        </section>

        {/* Subcategories Tabs Buttons on Top */}
        <nav className="subcat-tabs-nav" aria-label="Subcategory navigation">
          {subCategories.map((sub) => (
            <button
              key={sub}
              type="button"
              className={`subcat-tab-btn ${activeSubCategory.toLowerCase() === sub.toLowerCase() ? 'active' : ''}`}
              onClick={() => handleSubTabClick(sub)}
            >
              {sub.toUpperCase()}
            </button>
          ))}
        </nav>

        {/* Products Grid */}
        <section className="subcat-products-container">
          <div className="grid-meta-info">
            <span>SHOWING {filteredProducts.length} SYSTEM RECORDS</span>
            <div className="meta-line" />
          </div>

          {filteredProducts.length === 0 ? (
            <div className="no-records-card">
              <p>NO CLASSIFIED DATA REGISTERED UNDER THIS INDEX</p>
            </div>
          ) : (
            <div className="subcat-products-grid">
              {filteredProducts.map((p) => {
                const isDiscounted = p.originalPrice && p.originalPrice > p.price

                return (
                  <article key={p.id} className="subcat-product-card" onClick={() => onSelectProduct(p)}>
                    <div className="subcat-card-top">
                      <span className={`stock-badge ${p.status === 'In Stock' ? 'in' : 'out'}`}>{p.status}</span>
                      <span className="serial-number">{p.id.toUpperCase()}</span>
                    </div>

                    {p.image && (
                      <div className="subcat-product-image-wrapper">
                        <img src={p.image} alt={p.name} className="subcat-product-image" />
                      </div>
                    )}

                    <h3 className="subcat-product-title">{p.name}</h3>
                    
                    <div className="rating-row">
                      {renderStars(p.rating)}
                    </div>

                    <p className="subcat-product-desc">{p.description}</p>

                    <div className="subcat-product-pricing">
                      {isDiscounted ? (
                        <div className="price-container">
                          <span className="price-now">${p.price}</span>
                          <span className="price-old">${p.originalPrice}</span>
                          <span className="discount-tag">
                            -{Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}%
                          </span>
                        </div>
                      ) : (
                        <span className="price-now">${p.price}</span>
                      )}
                    </div>

                    <div className="subcat-card-actions" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        className="subcat-add-btn"
                        disabled={p.status !== 'In Stock'}
                        onClick={() => onAddToCart(p)}
                      >
                        ADD TO BAG
                      </button>
                      <button
                        type="button"
                        className="subcat-buy-btn"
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
                )
              })}
            </div>
          )}
        </section>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}

export default SubCategoryPage
