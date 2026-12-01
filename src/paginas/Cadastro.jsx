import { useState } from 'react'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { autenticacao, banco } from '../firebase'

function Cadastro() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [nome, setNome] = useState('')
  const [sobrenome, setSobrenome] = useState('')
  const [dataNascimento, setDataNascimento] = useState('')
  const [mensagem, setMensagem] = useState('')
  const navegar = useNavigate()

  async function cadastrarUsuario(evento) {
    evento.preventDefault()
    setMensagem('')

    try {
      const usuarioCriado = await createUserWithEmailAndPassword(autenticacao, email, senha)

      await setDoc(doc(banco, 'usuarios', usuarioCriado.user.uid), {
        uid: usuarioCriado.user.uid,
        email: email,
        nome: nome,
        sobrenome: sobrenome,
        dataNascimento: dataNascimento
      })

      setMensagem('Cadastro realizado com sucesso!')
      navegar('/login')
    } catch (erro) {
      if (erro.code === 'auth/email-already-in-use') {
        setMensagem('Este e-mail já está cadastrado.')
      } else if (erro.code === 'auth/weak-password') {
        setMensagem('A senha precisa ter pelo menos 6 caracteres.')
      } else {
        setMensagem('Não foi possível cadastrar. Confira os dados e tente novamente.')
        console.log(erro)
      }
    }
  }

  return (
    <div className="pagina">
      <div className="cartao">
        <h1>Cadastro</h1>
        <p>Preencha os dados para criar sua conta.</p>

        <form onSubmit={cadastrarUsuario}>
          <label>E-mail</label>
          <input type="email" value={email} onChange={(evento) => setEmail(evento.target.value)} required />

          <label>Senha</label>
          <input type="password" value={senha} onChange={(evento) => setSenha(evento.target.value)} minLength="6" required />

          <label>Nome</label>
          <input type="text" value={nome} onChange={(evento) => setNome(evento.target.value)} required />

          <label>Sobrenome</label>
          <input type="text" value={sobrenome} onChange={(evento) => setSobrenome(evento.target.value)} required />

          <label>Data de nascimento</label>
          <input type="date" value={dataNascimento} onChange={(evento) => setDataNascimento(evento.target.value)} required />

          <button type="submit">Cadastrar usuário</button>
        </form>

        {mensagem && <p className="mensagem">{mensagem}</p>}
        <p className="rodape">Já possui conta? <Link to="/login">Faça login</Link></p>
      </div>
    </div>
  )
}

export default Cadastro
