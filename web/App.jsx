import TarefasPages from './Pages/TarefasPage'
import Header from './components/header'
import Cadastro from './Pages/Cadastro'

function trocarPagina(caminho) {
  switch (caminho) {
    case '/':
      return <TarefasPages />
    case '/cadastro':
      return <Cadastro />
    default:
      return <h1>Pagina não encontrada.</h1>
  }
}

function App() {
  const caminho = window.location.pathname

  return (
    <>
      <Header />
      <main>{trocarPagina(caminho)}</main>
    </>
  )
}

export default App
