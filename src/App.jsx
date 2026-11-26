import { Link } from 'react-router'
import s from './App.module.css'
import { Menu } from './components/menu'

function App() {
  return (
    <>
      <Menu />
      <main className={s.home}>
        <section className={s.content}>
          <p className={s.eyebrow}>SEU PAINEL DE DADOS</p>
          <h1>Bem-vindo!</h1>
          <p className={s.description}>
            Explore gráficos e visualize o mapa em um só lugar.
          </p>
          <Link className={s.action} to="/charts">
            Abrir gráficos e mapa
          </Link>
        </section>
      </main>
    </>
  )
}

export default App
