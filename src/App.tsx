import Navbar from './components/navbar/Navbar'
import HeroSection from './components/hero/HeroSection'
import Services from './components/services/Services'
import Testimonials from './components/testimonials/Testimonials'
import Footer from './components/footer/Footer'

const App = () => {
  return (
    <div className="app-shell">
      <Navbar />
      <HeroSection />
      <Services />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App