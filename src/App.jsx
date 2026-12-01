import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import Rotas from './rotas/Rotas.jsx'

function App() {
  return (
    <BrowserRouter>
      <Rotas />
    </BrowserRouter>
  )
}

export default App