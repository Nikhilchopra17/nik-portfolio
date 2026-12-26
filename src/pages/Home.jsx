import { Link } from 'react-router-dom'
import TiltCard from '../components/TiltCard'

export default function Home() {
  return (
    <>
      <h1>Hi, I’m Nik. I build things for the web.</h1>
      <p className="intro">I’m a self-taught developer from Jaipur. Pick a side and try what I’ve made.</p>

      <div className="doors">
        <Link to="/react">
          <TiltCard className="door door-glass">
            <h2>React projects</h2>
            <p>Three apps, including a movie search and a hardware store.</p>
          </TiltCard>
        </Link>
        <Link to="/js">
          <TiltCard className="door door-deck">
            <h2>JavaScript control deck</h2>
            <p>Small experiments in plain JS: a snake game, a drum kit and more.</p>
          </TiltCard>
        </Link>
      </div>
    </>
  )
}
