import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Program from './components/Program.jsx'
import Project from './components/Project.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'


export default function App() {
  return (
    <>
      <Header />
      <main >
        <Hero />
        <Program />
        <Project />
        <CTA />
      </main>
      <Footer />
    </>
  )
}