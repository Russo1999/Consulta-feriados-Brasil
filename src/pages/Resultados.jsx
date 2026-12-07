
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function Resultados() {

  const { ano } = useParams();

  const [feriados, setFeriados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {

    const controller = new AbortController();

    async function buscarFeriados() {

      setCarregando(true);
      setErro("");
      setFeriados([]);

      if (!/^\d{4}$/.test(ano)) {
        setErro("Ano inválido. Informe quatro dígitos.");
        setCarregando(false);
        return;
      }

      try {

        const resposta = await fetch(
          `https://brasilapi.com.br/api/feriados/v1/${ano}`,
          { signal: controller.signal }
        );

        if (!resposta.ok) {
          throw new Error(
            "Não foi possível consultar os feriados desse ano."
          );
        }

        const dados = await resposta.json();

        if (!Array.isArray(dados)) {
          throw new Error("A resposta da API é inválida.");
        }

        setFeriados(dados);

      } catch (error) {

        if (error.name !== "AbortError") {
          setErro(error.message);
        }

      } finally {

        if (!controller.signal.aborted) {
          setCarregando(false);
        }

      }
    }

    buscarFeriados();

    return () => controller.abort();

  }, [ano]);

  function formatarData(data) {

    const [ano, mes, dia] = data.split("-");

    return `${dia}/${mes}/${ano}`;
  }

  function obterDiaSemana(data) {

    const [ano, mes, dia] = data.split("-");

    const dataFormatada = new Date(
      Number(ano),
      Number(mes) - 1,
      Number(dia)
    );

    return dataFormatada.toLocaleDateString("pt-BR", {
      weekday: "long"
    });
  }

  return (

    <div className="container">

      <header className="cabecalho">

        <Link to="/feriados" className="voltar">
          ← Nova consulta
        </Link>

        <h2>Feriados Brasil</h2>

      </header>

      <main className="resultados">

        <h1>Feriados de {ano}</h1>

        {carregando && (
          <p className="mensagem">
            Carregando feriados...
          </p>
        )}

        {erro && (
          <p className="erro">
            {erro}
          </p>
        )}

        {!carregando && !erro && (

          <>
            <div className="total">

              <h2>{feriados.length}</h2>

              <p>Feriados encontrados</p>

            </div>

            {feriados.length === 0 ? (

              <p className="mensagem">
                Nenhum feriado encontrado para esse ano.
              </p>

            ) : (

              <div className="tabela-container">

                <table>

                  <thead>
                    <tr>
                      <th>Data</th>
                      <th>Nome</th>
                      <th>Tipo</th>
                      <th>Dia da semana</th>
                    </tr>
                  </thead>

                  <tbody>

                    {feriados.map((feriado, index) => (

                      <tr key={`${feriado.date}-${index}`}>

                        <td>{formatarData(feriado.date)}</td>

                        <td>{feriado.name}</td>

                        <td>{feriado.type === "national" ? "Nacional" : feriado.type}</td>

                        <td>
                          {obterDiaSemana(feriado.date)}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </>

        )}

        <Link to="/feriados" className="botao">
          Realizar nova consulta
        </Link>

      </main>

      <footer>
        <p>Feriados Brasil - Dados fornecidos pela BrasilAPI</p>
      </footer>

    </div>

  );
}

export default Resultados;
