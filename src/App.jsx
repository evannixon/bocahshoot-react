import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import CategoryStack from './components/CategoryStack.jsx'
import Booking from './components/Booking.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <CategoryStack />
        <Booking />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
