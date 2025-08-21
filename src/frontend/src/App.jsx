import React, { useState } from 'react';
// import allData from './data.json'; NÃO É MAIS NECESSÁRIO POR CONTA DA API
import './App.css';

// Mapeamento de categorias
const categoryNames = {
  sales_orders: 'Pedidos de Venda',
  purchase_orders: 'Pedidos de Compra',
  materials: 'Materiais',
  equipments: 'Equipamentos',
  workforce: 'Mão de Obra',
};

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState(null);

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setSearchResults(null);
      return;
    }

    try {
      // Faz a requisição para a sua API REST
      const response = await fetch(`http://localhost:5268/api/search?q=${searchTerm}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Define os resultados da busca com os dados da API
      setSearchResults(data);

    } catch (error) {
      console.error("Erro ao buscar dados:", error);
      setSearchResults(null); // Limpa os resultados em caso de erro
    }
  };

  const getTotalResults = () => {
    if (!searchResults) return 0;
    return Object.values(searchResults).reduce((total, items) => total + items.length, 0);
  };

  const renderItem = (category, item) => {
    switch (category) {
      case 'sales_orders':
        return (
          <>
            <a href="#">#{item.SalesOrderID}</a> {item.MaterialName}{' '}
            <span className="float-end">Qtd: {item.Quantity} pc</span>
          </>
        );
      case 'purchase_orders':
        return (
          <>
            <a href="#">#{item.PurchaseOrderID}</a> {item.MaterialName}{' '}
            <span className="float-end">Qtd: {item.Quantity} pc</span>
          </>
        );
      case 'materials':
        return (
          <>
            <a href="#">#{item.MaterialID}</a> {item.MaterialName}
          </>
        );
      case 'equipments':
        return (
          <>
            <a href="#">#{item.EquipmentID}</a> {item.EquipmentName}
          </>
        );
      case 'workforce':
        return (
          <>
            <a href="#">#{item.WorkforceID}</a> {item.Name} - {item.Shift}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="text-center p-0">
              <img
                src="/logo_multisearch.png"
                alt="Logo MultiSearch"
                className="multisearch-logo"
              />
            </div>

            <div className="mb-4">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control search-input" 
                  placeholder="Digite sua busca..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearch();
                  }}
                />
                <button
                  className="btn search-button" 
                  onClick={handleSearch}
                >
                  🔍 Buscar
                </button>
              </div>
              {searchResults && (
                <small className="result-text mt-2 d-block">
                  Foram encontrados {getTotalResults()} resultados.
                </small>
              )}
            </div>

            {searchResults && (
              <>
                {Object.keys(searchResults).map(category => (
                  <div key={category} className="card mb-3">
                    <div className="card-header fw-bold">
                      {categoryNames[category]}{' '}
                      <span className="text-muted">({searchResults[category].length} itens encontrados)</span>
                    </div>
                    <ul className="list-group list-group-flush">
                      {searchResults[category].map((item, index) => (
                        <li key={index} className="list-group-item">
                          {renderItem(category, item)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </>
            )}

            {searchResults && getTotalResults() === 0 && (
              <div className="card">
                <div className="card-body text-center text-muted">
                  Nenhum resultado encontrado para "{searchTerm}".
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;