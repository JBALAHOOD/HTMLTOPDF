import Header from './components/Header'
import Hero from './components/Hero'
import ConversionTool from './components/ConversionTool'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <ConversionTool />
      <Features />
      <Testimonials />
      <Footer />
    </div>
  )
}

export default App