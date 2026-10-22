import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import VisionMission from './pages/VisionMission'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Manufacturing from './pages/Manufacturing'
import Quality from './pages/Quality'
import Certification from './pages/Certification'
import Exhibition from './pages/Exhibition'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-white">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About variant="about" />} />
            <Route path="/company-profile" element={<About variant="profile" />} />
            <Route path="/vision-mission" element={<VisionMission />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<ProductDetail />} />
            <Route path="/manufacturing" element={<Manufacturing />} />
            <Route path="/quality" element={<Quality />} />
            <Route path="/certification" element={<Certification />} />
            <Route path="/exhibition" element={<Exhibition />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
