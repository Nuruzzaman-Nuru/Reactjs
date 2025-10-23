import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Vite + React</h1>

      <div className="card">
        <h2>Count: {count}</h2>

        <div>
          <button
            onClick={() => setCount(count - 1)}
            style={{
              marginRight: '10px',
              padding: '10px 20px',
              fontSize: '16px',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            ➖ Minus
          </button>

          <button
            onClick={() => setCount(count + 1)}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            ➕ Plus
          </button>
        </div>

        <p style={{ marginTop: '20px' }}>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <footer>Made with ❤️ by Md.Nurzaman</footer>
    </>
  )
}

export default App

