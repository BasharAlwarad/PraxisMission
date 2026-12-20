import Layout from './components/Layout.jsx'
import { useRoute } from './lib/router.js'
import Home from './pages/Home.jsx'
import LevelsPage from './pages/LevelsPage.jsx'
import LevelPage from './pages/LevelPage.jsx'
import Glossary from './pages/Glossary.jsx'
import Quiz from './pages/Quiz.jsx'
import Achievements from './pages/Achievements.jsx'
import Certificate from './pages/Certificate.jsx'

export default function App() {
  const [section, param] = useRoute()

  let page
  switch (section) {
    case undefined:
      page = <Home />
      break
    case 'level':
      // key: Zustand (Tab, Übung) beim Wechsel zu einem anderen Level zurücksetzen
      page = param ? <LevelPage key={param} id={param} /> : <LevelsPage />
      break
    case 'glossar':
      page = <Glossary />
      break
    case 'quiz':
      page = <Quiz />
      break
    case 'erfolge':
      page = <Achievements />
      break
    case 'zertifikat':
      page = <Certificate />
      break
    default:
      page = <Home />
  }

  return <Layout section={section}>{page}</Layout>
}
