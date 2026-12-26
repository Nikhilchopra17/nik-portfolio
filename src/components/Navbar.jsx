import { NavLink } from 'react-router-dom'
import { links } from '../data'

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">Nik</NavLink>
      <div>
        <NavLink to="/react">React</NavLink>
        <NavLink to="/js">JavaScript</NavLink>
        <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </nav>
  )
}
