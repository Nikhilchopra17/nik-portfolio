import { Routes, Route } from 'react-router-dom'
import Home from './Home'
import MovieDetail from './MovieDetail'
import './movie.css'

// Everything under /movies is handled here
export default function MovieApp() {
  return (
    <div className="movie-app">
      <Routes>
        <Route index element={<Home />} />
        <Route path="movie/:id" element={<MovieDetail />} />
      </Routes>
    </div>
  )
}
