import {  useState } from 'react'
import './App.css'
import { send } from '@app/preload'

function App() {
  const [ping, setPing] = useState('ping');
  return (
    <>
      <h1>My stock manager</h1>
      <div className="card">
        <button onClick={async () => {
          const res = await send('main', 'ping');
          setPing(res);
        }}>
          {ping == 'ping' ? `send` : `get`}  {ping}
        </button>

      </div>
    </>
  )
}

export default App


