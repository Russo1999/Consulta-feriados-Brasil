
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Consulta() {

  const [ano, setAno] = useState("");
  const [erro, setErro] = useState("");

  const navigate = useNavigate();

  function consultar(event) {
    event.preventDefault();

    if (!/^\d{4}$/.test(ano)) {
      setErro("Digite um ano com quatro dígitos.");
      return;
    }

    setErro("");

    navigate(`/feriados/${ano}`);
  }

  return (
    <div className="container">

      <header className="cabecalho">

        <Link to="/" className="voltar">
          ← Início
        </Link>

        <h2>Feriados Brasil</h2>

      </header>

      <main className="conteudo">

        <h1>Consultar feriados</h1>

        <p>
          Informe o ano para consultar os feriados nacionais.
        </p>

        <form onSubmit={consultar}>

          <label htmlFor="ano">
            Ano desejado:
          </label>

          <input
            id="ano"
            type="text"
            placeholder="Exemplo: 2027"
            value={ano}
            maxLength={4}
            onChange={(event) => {
              setAno(event.target.value);
              setErro("");
            }}
          />

          {erro && <p className="erro">{erro}</p>}

          <button type="submit" className="botao">
            Pesquisar feriados
          </button>

        </form>

      </main>

      <footer>
        <p>Feriados Brasil</p>
      </footer>

    </div>
  );
}

export default Consulta;
