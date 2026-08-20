import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import MenuSection from './components/Menu'
import PizzaBuilder from './components/PizzaBuilder'
import Reviews from './components/Reviews'
import Delivery from './components/Delivery'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import Cart from './components/Cart'

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#F7F2E9] text-[#1A1210]">
        <Header />
        <main>
          <Hero />
          <About />
          <MenuSection />
          <PizzaBuilder />
          <Reviews />
          <Delivery />
          <Contacts />
        </main>
        <Footer />
        <Cart />
      </div>
    </CartProvider>
  )
}

export default App
