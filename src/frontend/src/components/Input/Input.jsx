import "./Input.css";
import lupa from "../../assets/icons/lupa.svg";
import { useState } from "react";

function Input({ OnInputChange }) {
  const [busca, setBusca] = useState();

  function addFind() {
    if (busca !== undefined) {
      OnInputChange(busca);
    }
  }

  return (
    <div className="buscador">
      <input
        onChange={(e) => setBusca(e.target.value)}
        className="input"
        type="text"
        placeholder="Pesquisar"
      />
      <button onClick={addFind}>
        <img className="lupa" src={lupa} alt="" />
      </button>
    </div>
  );
}

export default Input;
