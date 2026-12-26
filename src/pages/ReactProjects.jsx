import TiltCard from '../components/TiltCard'
import { reactProjects } from '../data'
import { Link } from 'react-router-dom'

export default function ReactProjects() {
  return (
    <>
      <h1>React projects</h1>
      <p className="intro">Open the live app, or read the code behind it.</p>

      <div className="grid">
        {reactProjects.map((project) => (
          <TiltCard key={project.name} className="glass">
            <h2>{project.name}</h2>
            <p>{project.about}</p>
            <ul>
              {project.tech.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <div className="actions">
              <Link className="button" to={project.live}>Open app</Link>
              <a href={project.code} target="_blank" rel="noreferrer">View code</a>
            </div>
          </TiltCard>
        ))}
      </div>
    </>
  )
}
