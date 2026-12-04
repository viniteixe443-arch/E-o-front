import { useState } from 'react';
import './CadastroNomes.css';

function CadastroNomes() {
  const [nomes, setNomes] = useState([]);
  const [novoNome, setNovoNome] = useState("");

  function adicionarNome() {
    if (novoNome.trim() === "") return;

    setNomes([...nomes, novoNome]);
    setNovoNome("");
  }

  return (
    <div className="nomes-container">
      <h2>Lista de nomes</h2>
      <input
        type="text"
        value={novoNome}
        onChange={(e) => setNovoNome(e.target.value)}
        placeholder="digite um nome"
      />
      <button onClick={adicionarNome}>adicionar</button>

      <ul>
        {nomes.map((nome, index) => (
          <li key={index}>{nome}</li>
        ))}
      </ul>
    </div>
  );
}

export default CadastroNomes;