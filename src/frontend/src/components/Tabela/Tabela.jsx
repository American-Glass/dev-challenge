import "./Tabela.css"; 

function Tabela({ name, items }) {
  
  return (
    <table>
      <thead>
        <tr>
          <th className="titulo" colSpan={2}>
            {name}
          </th>
          <th className="quantidade">
            (
            {items.length === 0
              ? "nenhum item encontrado"
              : items.length === 1
              ? "1 item encontrado"
              : items.length + " itens encontrados"}
            )
          </th>
        </tr>
      </thead>
      <tbody>
        {!items === undefined || items.length === 0 ? (<tr><td className="celula-vazia" colSpan={3}>nenhum item encontrado</td></tr>) 
        : (items.map((item) => (
          <tr key={item.id}>
            <td>
              <a href="">#{item.id}</a>
            </td>
            <td>{item.Nome}</td>
            <td className="quantidadeTd">{item.Qtd === 0 || item.Qtd === undefined ? "" : "Qtd: " + item.Qtd + " pç"}</td>
          </tr>
        )))
        }
        
      </tbody>
    </table>
  );
}

export default Tabela; 
