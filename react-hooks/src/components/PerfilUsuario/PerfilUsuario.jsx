import { useState, useEffect } from "react";

// Exercício 1: buscar UM usuário e mostrar nome + imagem
export default function PerfilUsuario() {
  const [usuario, setUsuario] = useState(null);

  async function buscarUsuario() {
    const resposta = await fetch("https://api.github.com/users/viniteixe443-arch");
    const dados = await resposta.json();
    setUsuario(dados); // atualiza o estado com os dados da API
  }

  useEffect(() => {
    buscarUsuario();
  }, []);

  if (usuario === null) {
    return <p>Carregando...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{usuario.name || usuario.login}</h2>
      <img
        src={usuario.avatar_url}
        alt={usuario.login}
        style={{ width: "150px", borderRadius: "50%" }}
      />
    </div>
  );
}