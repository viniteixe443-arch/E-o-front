import { useState } from "react";
import "./CadastroObjetos.css";

const LIMITE_BAIXO = 5;

function nivelDoEstoque(qtd) {
  if (qtd === 0) return { chave: "zerado", texto: "Sem estoque" };
  if (qtd <= LIMITE_BAIXO) return { chave: "baixo", texto: "Estoque baixo" };
  return { chave: "ok", texto: "Em estoque" };
}

function CadastroObjetos() {
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [itens, setItens] = useState([]);
  const [idEdicao, setIdEdicao] = useState(null);

  function Cadastrar() {
    const novoItem = {
      id: crypto.randomUUID(),
      nome: nome.trim(),
      quantidade: Number(quantidade),
    };
    setItens((anteriores) => [novoItem, ...anteriores]);
  }

  function habilitarEdicao(item) {
    setNome(item.nome);
    setQuantidade(String(item.quantidade));
    setIdEdicao(item.id);
  }

  function editar() {
    setItens((anteriores) =>
      anteriores.map((item) =>
        item.id === idEdicao
          ? { ...item, nome: nome.trim(), quantidade: Number(quantidade) }
          : item
      )
    );
  }

  function ajustar(id, delta) {
    setItens((anteriores) =>
      anteriores.map((item) =>
        item.id === id
          ? { ...item, quantidade: Math.max(0, item.quantidade + delta) }
          : item
      )
    );
  }

  function remover(id) {
    setItens((anteriores) => anteriores.filter((item) => item.id !== id));
    if (id === idEdicao) {
      limpar();
    }
  }

  function limpar() {
    setNome("");
    setQuantidade("");
    setIdEdicao(null);
  }

  function salvar(e) {
    e.preventDefault();
    if (nome.trim() === "" || quantidade === "") {
      return;
    }
    if (!Number.isInteger(Number(quantidade)) || Number(quantidade) < 0) {
      return;
    }
    if (idEdicao === null) {
      Cadastrar();
    } else {
      editar();
    }
    limpar();
  }

  const totalUnidades = itens.reduce((soma, i) => soma + i.quantidade, 0);
  const totalBaixos = itens.filter((i) => i.quantidade <= LIMITE_BAIXO).length;
  const editando = idEdicao !== null;

  return (
    <main className="estoque">
      <header className="estoque__topo">
        <h1>Controle de estoque</h1>
        <dl className="resumo">
          <div>
            <dt>Itens</dt>
            <dd>{itens.length}</dd>
          </div>
          <div>
            <dt>Unidades</dt>
            <dd>{totalUnidades}</dd>
          </div>
          <div className={totalBaixos > 0 ? "resumo__alerta" : ""}>
            <dt>Repor</dt>
            <dd>{totalBaixos}</dd>
          </div>
        </dl>
      </header>

      <form
        className={`formulario ${editando ? "formulario--edicao" : ""}`}
        onSubmit={salvar}
      >
        <p className="formulario__titulo">
          {editando ? "Editando item" : "Novo item"}
        </p>
        <div className="formulario__campos">
          <label className="campo campo--nome">
            <span>Nome do item</span>
            <input
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex.: Parafuso sextavado M8"
            />
          </label>
          <label className="campo campo--qtd">
            <span>Quantidade</span>
            <input
              type="number"
              min="0"
              step="1"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              placeholder="0"
            />
          </label>
        </div>
        <div className="formulario__acoes">
          <button type="submit" className="btn btn--primario">
            {editando ? "Salvar alterações" : "Adicionar item"}
          </button>
          {editando && (
            <button type="button" className="btn btn--fantasma" onClick={limpar}>
              Cancelar edição
            </button>
          )}
        </div>
      </form>

      {itens.length === 0 ? (
        <div className="vazio">
          <p className="vazio__titulo">Nenhum item no estoque</p>
          <p>Preencha o formulário acima para cadastrar o primeiro.</p>
        </div>
      ) : (
        <ul className="lista">
          {itens.map((item) => {
            const nivel = nivelDoEstoque(item.quantidade);
            return (
              <li
                key={item.id}
                className={`item item--${nivel.chave} ${
                  item.id === idEdicao ? "item--editando" : ""
                }`}
              >
                <div className="item__info">
                  <span className="item__nome">{item.nome}</span>
                  <span className={`selo selo--${nivel.chave}`}>{nivel.texto}</span>
                </div>

                <div className="item__qtd" role="group" aria-label={`Quantidade de ${item.nome}`}>
                  <button
                    type="button"
                    className="passo"
                    onClick={() => ajustar(item.id, -1)}
                    disabled={item.quantidade === 0}
                    aria-label="Diminuir uma unidade"
                  >
                    −
                  </button>
                  <span className="item__numero">{item.quantidade}</span>
                  <button
                    type="button"
                    className="passo"
                    onClick={() => ajustar(item.id, 1)}
                    aria-label="Aumentar uma unidade"
                  >
                    +
                  </button>
                </div>

                <div className="item__acoes">
                  <button
                    type="button"
                    className="btn btn--leve"
                    onClick={() => habilitarEdicao(item)}
                  >
                    Alterar
                  </button>
                  <button
                    type="button"
                    className="btn btn--leve btn--perigo"
                    onClick={() => remover(item.id)}
                  >
                    Remover
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}

export default CadastroObjetos;