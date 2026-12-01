import { useEffect, useState } from 'react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { autenticacao, banco } from '../firebase'

function Principal() {
  const [dadosUsuario, setDadosUsuario] = useState(null)
  const [mensagem, setMensagem] = useState('Carregando dados...')
  const navegar = useNavigate()

  useEffect(() => {
    const cancelarObservacao = onAuthStateChanged(autenticacao, async (usuario) => {
      if (usuario) {
        try {
          const documento = await getDoc(doc(banco, 'usuarios', usuario.uid))

          if (documento.exists()) {
            setDadosUsuario(documento.data())
            setMensagem('')
          } else {
            setMensagem('Não encontramos os dados deste usuário.')
          }
        } catch (erro) {
          setMensagem('Erro ao buscar os dados.')
          console.log(erro)
        }
      } else {
        navegar('/login')
      }
    })

    return () => cancelarObservacao()
  }, [navegar])

  async function sair() {
    await signOut(autenticacao)
    navegar('/login')
  }

  return (
    <div className="pagina">
      <div className="cartao">
        <h1>Página Principal</h1>
        {mensagem && <p className="mensagem">{mensagem}</p>}

        {dadosUsuario && (
          <div className="dados">
            <p><strong>Nome:</strong> {dadosUsuario.nome}</p>
            <p><strong>Sobrenome:</strong> {dadosUsuario.sobrenome}</p>
            <p><strong>Data de nascimento:</strong> {dadosUsuario.dataNascimento}</p>
          </div>
        )}

        <button onClick={sair}>Sair</button>
      </div>
    </div>
  )
}

export default Principal
