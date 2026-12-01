PROJETO CADASTRO E LOGIN - REACT + FIREBASE

1. Instale o Node.js no computador.
2. Abra a pasta do projeto no VS Code.
3. Abra o terminal e execute:
   npm install
4. Para rodar localmente:
   npm run dev
5. Para gerar a versão de produção:
   npm run build

CONFIGURANDO O FIREBASE
- Acesse https://console.firebase.google.com/
- Crie um projeto.
- Dentro do projeto, abra Authentication > Começar.
- Em Sign-in method, habilite E-mail/senha.
- Abra Firestore Database e crie um banco de dados.
- Na configuração do projeto, adicione um aplicativo Web (ícone </>).
- Copie as configurações fornecidas e substitua os valores no arquivo src/firebase.js.
- Para testes iniciais, configure regras do Firestore com segurança (não deixe regras abertas em produção).

DEPLOY
Você pode publicar pelo Netlify ou Vercel conectando seu repositório Git.
Comando de build: npm run build
Pasta de saída: dist

IMPORTANTE
O ZIP não contém node_modules. Essa pasta é criada novamente quando executar npm install.
