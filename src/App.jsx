import { Routes, Route, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ReactProjects from './pages/ReactProjects'
import JsProjects from './pages/JsProjects'
import ExpenseApp from './projects/expense/ExpenseApp'
import MovieApp from './projects/movie/MovieApp'
import StoreApp from './projects/store/StoreApp'

export default function App() {
  const { pathname } = useLocation()
  // each route gets its own theme class
  const theme = pathname === '/store' ? 'theme-store' :'/expense' ? 'theme-expense' : { '/react': 'theme-react', '/js': 'theme-js' }[pathname] || (pathname.startsWith('/movies') ? 'theme-movie' : 'theme-home')

  return (
    <div className={`app ${theme}`}>
      <Navbar />
      {/* a new key replays the animation on every page change */}
      <motion.main key={pathname} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
        <Routes>
          <Route path="/react" element={<ReactProjects />} />
          <Route path="/movies/*" element={<MovieApp />} />
          <Route path="/expense" element={<ExpenseApp />} />
          <Route path="/js" element={<JsProjects />} />
          <Route path="*" element={<Home />} />
          <Route path="/store" element={<StoreApp />} />
        </Routes>
      </motion.main>
    </div>
  )
}
