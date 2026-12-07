
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">

      <header className="cabecalho">
        <h2>Feriados Brasil</h2>
        <span>Consulta de feriados nacionais</span>
      </header>

      <main className="conteudo">

        <div className="icone">📅</div>

        <h1>Consulte os feriados nacionais</h1>

        <p>
          Planeje suas atividades e organize seus compromissos.
          Consulte os feriados nacionais de diferentes anos
          de maneira rápida e simples.
        </p>

        <Link to="/feriados" className="botao">
          Consultar feriados
        </Link>

      </main>

      <footer>
        <p>Feriados Brasil - Consulta de feriados nacionais</p>
      </footer>

    </div>
  );
}

export default Home;
