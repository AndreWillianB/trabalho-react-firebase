import { useState } from 'react'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { autenticacao } from '../firebase'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mensagem, setMensagem] = useState('')
  const navegar = useNavigate()

  async function entrar(evento) {
    evento.preventDefault()
    setMensagem('')

    try {
      await signInWithEmailAndPassword(autenticacao, email, senha)
      navegar('/principal')
    } catch (erro) {
      setMensagem('Usuário não cadastrado ou e-mail e senha incorretos.')
      console.log(erro)
    }
  }

  return (
    <div className="pagina">
      <div className="cartao">
        <h1>Login</h1>
        <p>Entre com seu e-mail e senha.</p>

        <form onSubmit={entrar}>
          <label>E-mail</label>
          <input type="email" value={email} onChange={(evento) => setEmail(evento.target.value)} required />

          <label>Senha</label>
          <input type="password" value={senha} onChange={(evento) => setSenha(evento.target.value)} required />

          <button type="submit">Acessar</button>
        </form>

        {mensagem && <p className="mensagem">{mensagem}</p>}
        <p className="rodape">Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link></p>
      </div>
    </div>
  )
}

export default Login
