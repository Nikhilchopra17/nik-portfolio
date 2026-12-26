import { links } from '../data'

export default function JsProjects() {
  return (
    <>
      <h1>JavaScript control deck</h1>
      <p className="intro">
        It runs right here. <a href={links.controlDeck} target="_blank" rel="noreferrer">Open it full screen</a>
      </p>
      {links.controlDeck === '#'
        ? <p className="screen empty">Add your Vercel URL in src/data.js to show the deck here.</p>
        : <iframe className="screen" src={links.controlDeck} title="JavaScript control deck" allow="microphone" />}
    </>
  )
}
