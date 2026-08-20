import { useEffect, useState } from "react"
import NavBar from "./components/Header/NavBar.jsx"
import Hero from "./components/Hero/Hero.jsx"
import FilterBar from "./components/FilterBar/FilterBar.jsx"
import VehicleList from "./components/VehicleList/VehicleList.jsx"
import ContactForm from "./components/ContactForm/ContactForm.jsx"
import Footer from "./components/Footer/Footer.jsx"
import "./App.css"

function App() {
  const [veiculos, setVeiculos] = useState([])
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos")
  const [veiculoSelecionado, setVeiculoSelecionado] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")

  useEffect(() => {
    async function carregarVeiculos() {
      try {
        const resposta = await fetch("/veiculos.json")

        if (!resposta.ok) {
          throw new Error("Não foi possível carregar as ofertas.")
        }

        const dados = await resposta.json()
        setVeiculos(dados)
      } catch (error) {
        setErro(error.message)
      } finally {
        setCarregando(false)
      }
    }

    carregarVeiculos()
  }, [])

  const veiculosFiltrados =
    categoriaSelecionada === "Todos"
      ? veiculos
      : veiculos.filter(
          (veiculo) => veiculo.categoria === categoriaSelecionada
        )

  function selecionarVeiculo(veiculo) {
    setVeiculoSelecionado(veiculo)

    setTimeout(() => {
      document
        .getElementById("contato")
        ?.scrollIntoView({ behavior: "smooth" })
    }, 0)
  }

  return (
    <>
      <NavBar />

      <main>
        <Hero />

        <section className="catalogo" id="ofertas">
          <div className="catalogo-cabecalho">
            <p className="rotulo">Catálogo</p>
            <h2>Escolha uma oferta em destaque</h2>
            <p>
              Compare diferentes categorias e selecione um modelo para registrar
              seu interesse.
            </p>
          </div>

          <FilterBar
            categoriaSelecionada={categoriaSelecionada}
            setCategoriaSelecionada={setCategoriaSelecionada}
          />

          {carregando && (
            <p className="mensagem-status">Carregando ofertas...</p>
          )}

          {erro && <p className="mensagem-status erro">{erro}</p>}

          {!carregando && !erro && (
            <VehicleList
              veiculos={veiculosFiltrados}
              selecionarVeiculo={selecionarVeiculo}
            />
          )}
        </section>

        <section className="faixa-informativa">
          <div>
            <strong>Atendimento personalizado</strong>
            <span>Escolha uma oferta e envie seus dados.</span>
          </div>

          <div>
            <strong>Catálogo dinâmico</strong>
            <span>Os cards foram carregados de um arquivo JSON.</span>
          </div>

          <div>
            <strong>Projeto didático</strong>
            <span>React, Vite e CSS puro, sem bibliotecas extras.</span>
          </div>
        </section>

        <ContactForm veiculoSelecionado={veiculoSelecionado} />
      </main>

      <Footer />
    </>
  )
}

export default App
