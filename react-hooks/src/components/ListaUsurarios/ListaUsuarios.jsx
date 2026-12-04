import { useState, useEffect } from "react";

export default function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState([]);

  async function buscarUsuarios() {
    const resposta = await fetch("https://github.com/viniteixe443-arch");
    const dados = await resposta.json();
    setUsuarios(dados); // atualiza o estado com os dados da API
  }

  useEffect(() => {
    buscarUsuarios();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Lista de Usuários (API)</h2>
      <ul>
        {usuarios.map(usuario => (
          <li key={usuario.id}>{usuario.name}</li>
        ))}
      </ul>
    </div>
  );
}
