import React from 'react'
import './CartDrawer.css'

function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) {
  if (!isOpen) return null

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  }

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-container" onClick={(e) => e.stopPropagation()}>
        <header className="cart-header">
          <div className="cart-header-title">
            <svg className="cart-title-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <h2>TACTICAL GEAR BAG</h2>
          </div>
          <button className="cart-close-btn" onClick={onClose} aria-label="Close gear bag">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </header>

        <div className="cart-items-list">
          {cartItems.length === 0 ? (
            <div className="cart-empty-state">
              <div className="empty-gear-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
              <p className="empty-message-primary">NO DEPLOYMENT GEAR LOADED</p>
              <p className="empty-message-secondary">Your tactical gear bag is currently empty. Browse the weapons, ammunition, or gear catalog to add supplies.</p>
              <button className="empty-action-btn" onClick={onClose}>BROWSE PRODUCTS</button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.product.id} className="cart-item-card">
                <div className="cart-item-info">
                  <span className="cart-item-tag">{item.product.subCategory}</span>
                  <h4 className="cart-item-name">{item.product.name}</h4>
                  <span className="cart-item-unit-price">${item.product.price} each</span>
                </div>

                <div className="cart-item-controls">
                  <div className="qty-control-box">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="qty-number">{item.quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-item-price-bin">
                    <span className="cart-item-total-price">${item.product.price * item.quantity}</span>
                    <button
                      type="button"
                      className="remove-item-btn"
                      onClick={() => onRemoveItem(item.product.id)}
                      title="Remove supply"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <footer className="cart-summary-footer">
            <div className="cart-summary-line">
              <span>SUBTOTAL</span>
              <span className="subtotal-amount">${calculateTotal()}</span>
            </div>
            <div className="cart-summary-line logistics">
              <span>LOGISTICS DEPLOYMENT</span>
              <span className="logistics-amount">FREE SHIPPING</span>
            </div>
            <div className="cart-summary-line grand-total">
              <span>TOTAL ESTIMATE</span>
              <span className="total-amount">${calculateTotal()}</span>
            </div>

            <button
              type="button"
              className="cart-checkout-btn"
              onClick={() => {
                onCheckout()
                onClose()
              }}
            >
              PROCEED TO SECURE CHECKOUT
            </button>
          </footer>
        )}
      </div>
    </div>
  )
}

export default CartDrawer
