import { Routes, Route, Navigate } from 'react-router-dom'
import React from 'react'
import Cadastro from '../paginas/Cadastro.jsx'
import Login from '../paginas/Login.jsx'
import Principal from '../paginas/Principal.jsx'

function Rotas() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/login" element={<Login />} />
      <Route path="/principal" element={<Principal />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  )
}

export default Rotas
