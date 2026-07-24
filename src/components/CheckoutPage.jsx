import React, { useState } from 'react'
import './CheckoutPage.css'

function CheckoutPage({ cartItems, onClearCart, onNavigate }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  })

  const [orderPlaced, setOrderPlaced] = useState(false)
  const [trackingNumber, setTrackingNumber] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const handleInput = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Quick validation
    if (!form.fullName || !form.email || !form.address || !form.cardNumber) {
      setErrorMsg('Please fill in all required deployment fields.')
      return
    }

    // Generate random tracking number
    const tracking = `BL-${Math.floor(100000 + Math.random() * 900000)}-${form.zipCode || 'US'}`
    setTrackingNumber(tracking)
    setOrderPlaced(true)
    setErrorMsg('')
    onClearCart()
  }

  const calculateTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  }

  if (orderPlaced) {
    return (
      <div className="checkout-success-shell">
        <div className="success-badge-container">
          <svg className="success-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        
        <h2>DEPLOYMENT SHIPMENT SCHEDULED</h2>
        <p className="success-sub">Order verified. Logistics team is packing your gear for immediate courier shipment.</p>
        
        <div className="receipt-box">
          <div className="receipt-row">
            <span>ORDER TRACKING NUMBER:</span>
            <strong className="tracking-code">{trackingNumber}</strong>
          </div>
          <div className="receipt-row">
            <span>DELIVERY ADDRESS:</span>
            <span>{form.address}, {form.city}</span>
          </div>
          <div className="receipt-row">
            <span>COURIER CARRIER:</span>
            <span>Blackline Express Tactical Logistics</span>
          </div>
          <div className="receipt-row estimate">
            <span>ESTIMATED ARRIVAL:</span>
            <span>2-3 Business Days</span>
          </div>
        </div>

        <button type="button" className="success-return-btn" onClick={() => onNavigate('home')}>
          RETURN TO OPERATIONS BASE
        </button>
      </div>
    )
  }

  return (
    <div className="checkout-shell">
      <div className="checkout-grid">
        <div className="checkout-form-section">
          <h2>LOGISTICS BRIEFING & SHIPPING DETAILS</h2>
          {errorMsg && <p className="checkout-error">{errorMsg}</p>}

          <form onSubmit={handleSubmit} className="checkout-form">
            <section className="form-group-section">
              <h3>1. Operator Information</h3>
              <div className="form-row">
                <div className="form-col">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleInput}
                    required
                    placeholder="Imran Ali"
                  />
                </div>
              </div>
              <div className="form-row split-2">
                <div className="form-col">
                  <label htmlFor="email">Secure Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleInput}
                    required
                    placeholder="operator@blackline.com"
                  />
                </div>
                <div className="form-col">
                  <label htmlFor="phone">Phone Contact</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleInput}
                    placeholder="+1 (555) 019-2831"
                  />
                </div>
              </div>
            </section>

            <section className="form-group-section">
              <h3>2. Drop Zone Address</h3>
              <div className="form-row">
                <div className="form-col">
                  <label htmlFor="address">Street Address *</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={form.address}
                    onChange={handleInput}
                    required
                    placeholder="123 Tactical Way Suite 4"
                  />
                </div>
              </div>
              <div className="form-row split-2">
                <div className="form-col">
                  <label htmlFor="city">City / Base Location</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={form.city}
                    onChange={handleInput}
                    placeholder="Fort Bragg"
                  />
                </div>
                <div className="form-col">
                  <label htmlFor="zipCode">ZIP Code / Sector</label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={form.zipCode}
                    onChange={handleInput}
                    placeholder="28310"
                  />
                </div>
              </div>
            </section>

            <section className="form-group-section">
              <h3>3. Funding Source (Credit Card)</h3>
              <div className="form-row">
                <div className="form-col">
                  <label htmlFor="cardName">Cardholder Name</label>
                  <input
                    type="text"
                    id="cardName"
                    name="cardName"
                    value={form.cardName}
                    onChange={handleInput}
                    placeholder="Imran Ali"
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-col">
                  <label htmlFor="cardNumber">Card Number *</label>
                  <input
                    type="text"
                    id="cardNumber"
                    name="cardNumber"
                    value={form.cardNumber}
                    onChange={handleInput}
                    required
                    placeholder="4000 1234 5678 9010"
                  />
                </div>
              </div>
              <div className="form-row split-2">
                <div className="form-col">
                  <label htmlFor="cardExpiry">Expiration Date *</label>
                  <input
                    type="text"
                    id="cardExpiry"
                    name="cardExpiry"
                    value={form.cardExpiry}
                    onChange={handleInput}
                    required
                    placeholder="MM/YY"
                  />
                </div>
                <div className="form-col">
                  <label htmlFor="cardCvv">CVV Code *</label>
                  <input
                    type="text"
                    id="cardCvv"
                    name="cardCvv"
                    value={form.cardCvv}
                    onChange={handleInput}
                    required
                    placeholder="***"
                  />
                </div>
              </div>
            </section>

            <button type="submit" className="place-order-btn">
              AUTHORIZE AND PLACE ORDER
            </button>
          </form>
        </div>

        <div className="checkout-summary-section">
          <h2>ORDER MANIFEST PREVIEW</h2>
          
          <div className="manifest-list">
            {cartItems.length === 0 ? (
              <p className="manifest-empty">NO DEPLOYMENT ITEMS IN MANIFEST</p>
            ) : (
              cartItems.map((item) => (
                <div key={item.product.id} className="manifest-item">
                  <div className="manifest-item-details">
                    <span className="manifest-item-tag">{item.product.subCategory}</span>
                    <h4>{item.product.name}</h4>
                    <span className="manifest-item-qty">Qty: {item.quantity}</span>
                  </div>
                  <span className="manifest-item-price">${item.product.price * item.quantity}</span>
                </div>
              ))
            )}
          </div>

          <div className="manifest-summary">
            <div className="manifest-summary-line">
              <span>MANIFEST SUBTOTAL:</span>
              <span>${calculateTotal()}</span>
            </div>
            <div className="manifest-summary-line code">
              <span>SHIPPING:</span>
              <span className="free-tag">FREE LOGISTICS</span>
            </div>
            <div className="manifest-summary-line total">
              <span>TOTAL INVOICED:</span>
              <span className="grand-total-amount">${calculateTotal()}</span>
            </div>
          </div>
          
          <button type="button" className="back-to-cart-btn" onClick={() => onNavigate('armoury')}>
            CANCEL AND ADJUST LOADOUT
          </button>
        </div>
      </div>
    </div>
  )
}

export default CheckoutPage
