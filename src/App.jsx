import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SmoothScroll from './components/SmoothScroll'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Collections from './pages/Collections'
import ProductDetail from './pages/ProductDetail'
import Craftsmanship from './pages/Craftsmanship'
import OurStory from './pages/OurStory'
import Journal from './pages/Journal'
import Contact from './pages/Contact'
import DesignSystem from './pages/DesignSystem'

export default function App() {
  return (
    <SmoothScroll>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-navy text-bone selection:bg-copper selection:text-navy">
          <Navbar />
          <main className="flex-grow pt-24">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/collections/:id" element={<ProductDetail />} />
              <Route path="/craftsmanship" element={<Craftsmanship />} />
              <Route path="/story" element={<OurStory />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/design-system" element={<DesignSystem />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </SmoothScroll>
  )
}
