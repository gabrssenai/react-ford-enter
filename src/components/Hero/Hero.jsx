import "./Hero.css"

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-conteudo">
        <p className="hero-rotulo">Ofertas especiais</p>

        <h1>Encontre o veículo ideal para sua próxima jornada.</h1>

        <p className="hero-texto">
          Explore modelos, filtre categorias e registre seu interesse em poucos
          passos.
        </p>

        <div className="hero-acoes">
          <a className="botao-primario" href="#ofertas">
            Explorar ofertas
          </a>

          <a className="botao-secundario" href="#contato">
            Falar com atendimento
          </a>
        </div>
      </div>

      <div className="hero-destaque" aria-label="Destaque do catálogo">
        <span>Modelo em destaque</span>
        <strong>Ranger Black</strong>
        <small>Desempenho para cidade e estrada</small>
      </div>
    </section>
  )
}

export default Hero
