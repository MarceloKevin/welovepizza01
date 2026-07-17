import Header from './components/Header'
import Hero from './components/Hero'
import Stores from './components/Stores'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import CTA from './components/CTA'
import Instagram from './components/Instagram'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stores />
        <Menu />
        <Gallery />
        <CTA />
        <Instagram />
      </main>
      <Footer />
    </>
  )
}

export default App
