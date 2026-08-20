import "./VehicleCard.css"

function VehicleCard({ veiculo, selecionarVeiculo }) {
  return (
    <article className="vehicle-card">
      <div className="vehicle-card-imagem">
        <img src={veiculo.imagem} alt={`Imagem ilustrativa do ${veiculo.modelo}`} />
      </div>

      <div className="vehicle-card-conteudo">
        <div className="vehicle-card-topo">
          <span>{veiculo.categoria}</span>
          <small>{veiculo.ano}</small>
        </div>

        <h3>{veiculo.modelo}</h3>

        <p>{veiculo.descricao}</p>

        <div className="vehicle-card-preco">
          <small>A partir de</small>
          <strong>
            {veiculo.preco.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL"
            })}
          </strong>
        </div>

        <button type="button" onClick={() => selecionarVeiculo(veiculo)}>
          Tenho interesse
        </button>
      </div>
    </article>
  )
}

export default VehicleCard
