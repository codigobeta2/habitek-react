import { useState } from 'react'
import '../scss/card.css';


export default function Card({ title, text }) {
  const [active, setActive] = useState(false)

  function handleClick() {
    setActive(!active)
  }

  return (
    <div
      className={`card ${active ? 'click' : ''}`}
      onClick={handleClick}
    >
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}