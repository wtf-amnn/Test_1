import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
          <h1>Test App</h1>
          <p>
            This is a simple test app.
          </p>
      </section>
    </>
  )
}

export default App
