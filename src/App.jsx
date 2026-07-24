import { useState } from 'react'
import HomePage from './home/HomePage'
import ArmouryPage from './armoury/ArmouryPage'
import SubCategoryPage from './armoury/SubCategoryPage'
import MissionLicensePage from './components/MissionLicensePage'
import CheckoutPage from './components/CheckoutPage'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [activeSubCategory, setActiveSubCategory] = useState('')
  const [cart, setCart] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isCartOpen, setIsCartOpen] = useState(false)

  // Navigation controller
  const handleNavigate = (page, subCategory = '') => {
    setCurrentPage(page)
    if (subCategory) {
      setActiveSubCategory(subCategory)
    } else {
      // Set defaults for subpages if navigated to directly
      if (page === 'weapons') setActiveSubCategory('SMGs')
      if (page === 'gears') setActiveSubCategory('BDUs')
      if (page === 'ammunition') setActiveSubCategory('low calibur rounds')
    }
    // Auto-scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  // Cart operations
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id)
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prevCart, { product, quantity: 1 }]
    })
  }

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId)
      return
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const handleRemoveItem = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId))
  }

  const handleClearCart = () => {
    setCart([])
  }

  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <div className="app-container">
      {/* Dynamic Main Routing Switch */}
      {(() => {
        switch (currentPage) {
          case 'home':
            return (
              <HomePage
                onNavigate={handleNavigate}
                onSelectProduct={setSelectedProduct}
                onAddToCart={handleAddToCart}
                onBuyNow={() => handleNavigate('checkout')}
                cartCount={getCartCount()}
                onOpenCart={() => setIsCartOpen(true)}
              />
            )
          case 'armoury':
            return (
              <ArmouryPage
                onNavigate={handleNavigate}
                onSelectProduct={setSelectedProduct}
                cartCount={getCartCount()}
                onOpenCart={() => setIsCartOpen(true)}
              />
            )
          case 'weapons':
          case 'gears':
          case 'ammunition':
            return (
              <SubCategoryPage
                category={currentPage}
                activeSubCategory={activeSubCategory}
                onNavigate={handleNavigate}
                onSelectProduct={setSelectedProduct}
                onAddToCart={handleAddToCart}
                onBuyNow={() => handleNavigate('checkout')}
                cartCount={getCartCount()}
                onOpenCart={() => setIsCartOpen(true)}
              />
            )
          case 'our-mission':
          case 'license':
            return (
              <div className="wrapped-page-shell">
                <Navbar
                  activePage={currentPage}
                  onNavigate={handleNavigate}
                  onSelectProduct={setSelectedProduct}
                  cartCount={getCartCount()}
                  onOpenCart={() => setIsCartOpen(true)}
                />
                <MissionLicensePage initialTab={currentPage === 'our-mission' ? 'mission' : 'license'} />
                <Footer onNavigate={handleNavigate} />
              </div>
            )
          case 'checkout':
            return (
              <div className="wrapped-page-shell">
                <Navbar
                  activePage="checkout"
                  onNavigate={handleNavigate}
                  onSelectProduct={setSelectedProduct}
                  cartCount={getCartCount()}
                  onOpenCart={() => setIsCartOpen(true)}
                />
                <CheckoutPage
                  cartItems={cart}
                  onClearCart={handleClearCart}
                  onNavigate={handleNavigate}
                />
                <Footer onNavigate={handleNavigate} />
              </div>
            )
          default:
            return <HomePage onNavigate={handleNavigate} />
        }
      })()}

      {/* Global Shopping Cart Overlay Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => handleNavigate('checkout')}
      />

      {/* Global Product Details Tactical Briefing Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={() => handleNavigate('checkout')}
        />
      )}
    </div>
  )
}

export default App
