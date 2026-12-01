// Coloque aqui os dados do seu projeto Firebase
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const configuracaoFirebase = {
  apiKey: "AIzaSyA9CHeP8OwJgF4dL7HKF3j50fRcEjENlYE",
  authDomain: "trabalho-react-20d72.firebaseapp.com",
  projectId: "trabalho-react-20d72",
  storageBucket: "trabalho-react-20d72.firebasestorage.app",
  messagingSenderId: "56222736896",
  appId: "1:56222736896:web:d0e778a8c88ba43cbf2ee5",
  measurementId: "G-02E8P4070N"
}

const aplicativo = initializeApp(configuracaoFirebase)
export const autenticacao = getAuth(aplicativo)
export const banco = getFirestore(aplicativo)
