import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [apiResult, setApiResult] = useState<string | null>(null);

  const callApi = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/test');
      if (!response.ok) throw new Error('API error');
      const data = await response.text();
      setApiResult(data);
    } catch (err) {
      setApiResult('Error calling API');
    }
  };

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
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <button onClick={callApi} style={{ marginLeft: '1em' }}>
          Call API
        </button>
        {apiResult && (
          <div style={{ marginTop: '1em' }}>
            <strong>API Result:</strong> {apiResult}
          </div>
        )}
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
