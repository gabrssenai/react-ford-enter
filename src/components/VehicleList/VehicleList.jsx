import VehicleCard from "../VehicleCard/VehicleCard.jsx"
import "./VehicleList.css"

function VehicleList({ veiculos, selecionarVeiculo }) {
  if (veiculos.length === 0) {
    return <p>Nenhum veículo encontrado nessa categoria.</p>
  }

  return (
    <div className="vehicle-grid">
      {veiculos.map((veiculo) => (
        <VehicleCard
          key={veiculo.id}
          veiculo={veiculo}
          selecionarVeiculo={selecionarVeiculo}
        />
      ))}
    </div>
  )
}

export default VehicleList
