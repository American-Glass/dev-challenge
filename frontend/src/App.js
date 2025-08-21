import { useState, useEffect } from "react"
import "bootstrap/dist/css/bootstrap.min.css"
import { FaSearch } from "react-icons/fa"
import logo from "./images/logo_multisearch.png"
// import data from './data/data.json'; // JSON local

const categoryLabels = {
  sales_orders: "Pedidos de Venda",
  purchase_orders: "Pedidos de Compra",
  materials: "Produtos",
  equipments: "Equipamentos",
  workforce: "Mão de obra",
}

function App() {
  const [searchTerm, setSearchTerm] = useState("")
  const [results, setResults] = useState({ filtered: {}, total: 0 })
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async () => {
    setIsLoading(true)
    try {
      const res = await fetch(`http://localhost:3001/search?q=${encodeURIComponent(searchTerm)}`)
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
      const data = await res.json()
      setResults({
        filtered: data.result || {},
        total: data.total || 0,
      })
    } catch (error) {
      console.error("Erro ao buscar no backend:", error)
      setResults({ filtered: {}, total: 0 })
    } finally {
      setIsLoading(false)
    }
  }

  //Carregar automaticamente (sem filtro)
  useEffect(() => {
    handleSearch()
  }, [])

  const generateItemKey = (item, category, index) => {
    const itemID =
      item.MaterialID || item.SalesOrderID || item.PurchaseOrderID || item.EquipmentID || item.WorkforceID || item.id
    return `${category}-${itemID || index}`
  }

  const getItemID = (item) =>
    item.MaterialID || item.SalesOrderID || item.PurchaseOrderID || item.EquipmentID || item.WorkforceID || item.id || ""

  const getItemName = (item) =>
    item.MaterialName ||
    item.CustomerName ||
    item.SupplierName ||
    item.EquipmentName ||
    item.WorkerName ||
    item.Name ||
    item.name ||
    ""

  return (
    <div className="container my-4" style={{ maxWidth: 550 }}>
      <div className="text-center mb-4">
        <img src={logo} alt="Logo MultiSearch" width={250} />
      </div>

      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Digite sua busca..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          disabled={isLoading}
        />
        <button className="btn btn-light border" onClick={handleSearch} disabled={isLoading}>
          <FaSearch />
        </button>
      </div>

      {isLoading && (
        <div className="text-center mb-3">
          <div className="spinner-border spinner-border-sm" role="status">
            <span className="visually-hidden">Carregando...</span>
          </div>
        </div>
      )}

      {!isLoading && (
        <p className="text-muted">
          Foram encontrados {results.total} {results.total === 1 ? "resultado" : "resultados"}:
        </p>
      )}

      {!isLoading &&
        Object.keys(results.filtered).map((category) => {
          const items = results.filtered[category] || []

          return (
            <div className="card mb-3" key={category}>
              <div className="card-header d-flex justify-content-between">
                {/* Categoria em negrito */}
                <span className="fw-bold">{categoryLabels[category]}</span>
                
                <span className="text-muted">
                  {items.length > 0
                    ? `(${items.length} ${items.length === 1 ? "item encontrado" : "itens encontrados"})`
                    : `(nenhum item encontrado)`}
                </span>
              </div>
              <ul className="list-group list-group-flush">
                {items.length > 0 ? (
                  items.map((item, index) => (
                    <li className="list-group-item" key={generateItemKey(item, category, index)}>
                      <span style={{ color: "red", textDecoration: "underline" }}>
                        #{getItemID(item)}
                      </span>{" "}

                      <span>{getItemName(item)}</span>

                      {item.Quantity && (
                        <span className="float-end" style={{ fontSize: "0.9em" }}>
                          Qtd: {item.Quantity} pç
                        </span>
                      )}
                    </li>
                  ))
                ) : (
                  <li className="list-group-item text-center text-muted fst-italic" key={`${category}-empty`}>
                    nenhum item encontrado
                  </li>
                )}
              </ul>
            </div>
          )
        })}
    </div>
  )
}

export default App
