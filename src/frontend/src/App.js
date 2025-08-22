import Logo from "./components/Logo/Logo";
import dadosExemplo from "././assets/data/data.json"; //Dados de exemplo para renderizar aplicação.
import Input from "./components/Input/Input";
import Tabela from "./components/Tabela/Tabela";
import Results from "./components/Results/Results";
import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [dados, setDados] = useState({
    vendas: [],
    compras: [],
    produtos: [],
    equipamentos: [],
    mdeobra: [],
  });
  const [inputValue, setinputValue] = useState();

  useEffect(() => {
    fetch(`http://localhost:5000/search/${inputValue}`)
      .then((res) => res.json())
      .then((data) => setDados(data))
      .catch((err) => console.error("Erro ao consultar JSON", err));
  }, [inputValue]);

  const resultados = Number(
    dados.vendas.length +
      dados.compras.length +
      dados.produtos.length +
      dados.equipamentos.length +
      dados.mdeobra.length
  );

  return (
    <div className="App">
      <div>
        <Logo />
      </div>

      <section className="Secao">
        <Input OnInputChange={setinputValue} />
        <Results results={resultados} />

        <Tabela name="Pedidos de Vendas" items={dados.vendas} />
        <Tabela name="Pedidos de Compra" items={dados.compras} />
        <Tabela name="Produtos" items={dados.produtos} />
        <Tabela name="Equipamentos" items={dados.equipamentos} />
        <Tabela name="Mão de obra" items={dados.mdeobra} />
      </section>
    </div>
  );
}

export default App;
