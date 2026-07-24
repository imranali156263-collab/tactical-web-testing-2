import React, { useState } from 'react'
import './ProductModal.css'

function ProductModal({ product, onClose, onAddToCart, onBuyNow }) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  if (!product) return null

  const renderStars = (rating) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <svg
          key={i}
          className={`star-icon ${i <= rating ? 'filled' : 'empty'}`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill={i <= rating ? '#fff200' : 'none'}
          stroke="#fff200"
          strokeWidth="2"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      )
    }
    return stars
  }

  const isDiscounted = product.originalPrice && product.originalPrice > product.price

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div className="modal-content-grid">
          <div className="modal-visual">
            <div className="tactical-grid-pattern" />
            {product.gallery && product.gallery.length > 0 ? (
              <div className="modal-gallery">
                <div className="main-image-wrapper">
                  <img src={product.gallery[activeImageIdx]} alt={product.name} className="modal-main-image" />
                </div>
                {product.gallery.length > 1 && (
                  <div className="modal-thumbnails">
                    {product.gallery.map((img, idx) => (
                      <div 
                        key={idx} 
                        className={`thumbnail-wrapper ${idx === activeImageIdx ? 'active' : ''}`}
                        onClick={() => setActiveImageIdx(idx)}
                      >
                        <img src={img} alt={`${product.name} ${idx + 1}`} className="modal-thumbnail" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="visual-fallback">
                <span className="fallback-category">{product.subCategory}</span>
                <span className="fallback-id">{product.id.toUpperCase()}</span>
                <div className="radar-circle" />
              </div>
            )}
            <div className="tactical-status-bar">
              <span className={`status-badge ${product.status === 'In Stock' ? 'in-stock' : 'sold-out'}`}>
                {product.status}
              </span>
              <span className="rating-container">
                {renderStars(product.rating)}
              </span>
            </div>
          </div>

          <div className="modal-details">
            <p className="details-category-path">{product.category.toUpperCase()} // {product.subCategory}</p>
            <h2 className="details-title">{product.name}</h2>
            
            <div className="details-price-tag">
              {isDiscounted ? (
                <div className="price-wrapper">
                  <span className="price-current">${product.price}</span>
                  <span className="price-original">${product.originalPrice}</span>
                  <span className="discount-badge">
                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </span>
                </div>
              ) : (
                <span className="price-current">${product.price}</span>
              )}
            </div>

            <div className="details-description">
              <h3>TACTICAL BRIEFING:</h3>
              <p>{product.description}</p>
            </div>

            <div className="details-properties">
              <h3>SYSTEM SPECIFICATIONS:</h3>
              <div className="properties-grid">
                {Object.entries(product.properties || {}).map(([key, value]) => (
                  <div key={key} className="prop-row">
                    <span className="prop-key">{key}</span>
                    <span className="prop-val">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="details-actions">
              <button
                type="button"
                className="add-cart-btn"
                disabled={product.status !== 'In Stock'}
                onClick={() => {
                  onAddToCart(product)
                  onClose()
                }}
              >
                ADD TO GEAR BAG
              </button>
              <button
                type="button"
                className="buy-now-btn"
                disabled={product.status !== 'In Stock'}
                onClick={() => {
                  onAddToCart(product)
                  onBuyNow()
                  onClose()
                }}
              >
                PROCEED TO BUY
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
