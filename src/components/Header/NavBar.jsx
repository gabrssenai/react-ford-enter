import { useState } from "react"
import "./NavBar.css"

function NavBar() {
  const [menuAberto, setMenuAberto] = useState(false)

  function fecharMenu() {
    setMenuAberto(false)
  }

  return (
    <header className="navbar">
      <a className="navbar-logo" href="#inicio" onClick={fecharMenu}>
        <span className="logo-marca">FORD</span>
        <span className="logo-complemento">ENTER</span>
      </a>

      <button
        type="button"
        className="menu-toggle"
        aria-label="Abrir ou fechar menu"
        aria-expanded={menuAberto}
        onClick={() => setMenuAberto(!menuAberto)}
      >
        {menuAberto ? "✕" : "☰"}
      </button>

      <nav className={menuAberto ? "navbar-menu aberto" : "navbar-menu"}>
        <a href="#inicio" onClick={fecharMenu}>
          Início
        </a>
        <a href="#ofertas" onClick={fecharMenu}>
          Ofertas
        </a>
        <a href="#contato" onClick={fecharMenu}>
          Contato
        </a>
      </nav>

      <a className="navbar-botao" href="#ofertas">
        Ver veículos
      </a>
    </header>
  )
}

export default NavBar
