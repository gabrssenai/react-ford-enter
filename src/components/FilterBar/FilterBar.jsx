import "./FilterBar.css"

function FilterBar({
  categoriaSelecionada,
  setCategoriaSelecionada
}) {
  const categorias = ["Todos", "Picape", "SUV", "Performance"]

  return (
    <div className="filter-bar" aria-label="Filtros de veículos">
      {categorias.map((categoria) => (
        <button
          key={categoria}
          type="button"
          className={
            categoriaSelecionada === categoria
              ? "filtro ativo"
              : "filtro"
          }
          onClick={() => setCategoriaSelecionada(categoria)}
        >
          {categoria}
        </button>
      ))}
    </div>
  )
}

export default FilterBar
