import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Story from './components/Story'
import Menu from './components/Menu'
import Roastery from './components/Roastery'
import Gallery from './components/Gallery'
import Locations from './components/Locations'
import Journal from './components/Journal'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="grain-overlay">
      <Navbar />
      <Hero />
      <Story />
      <Menu />
      <Roastery />
      <Gallery />
      <Locations />
      <Journal />
      <Newsletter />
      <Footer />
    </div>
  )
}
