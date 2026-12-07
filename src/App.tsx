import Header from './components/Header/Header'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import WhoWeAre from './sections/WhoWeAre/WhoWeAre'
import Gallery from './sections/Gallery/Gallery'
import Visit from './sections/Visit/Visit'
import MenuPreview from './sections/MenuPreview/MenuPreview'
import MenuPage from './pages/MenuPage/MenuPage'
import ExperienceTicker from './components/ExperienceTicker/ExperienceTicker'
import styles from './App.module.css'

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'

  if (currentPath === '/menu') {
    return <MenuPage />
  }

  return (
    <main className={styles.page}>
      <Header />
      <Hero />
      <ExperienceTicker />
      <About />
      <WhoWeAre />
      <Gallery />
      <MenuPreview />
      <Visit />
    </main>
  )
}

export default App
