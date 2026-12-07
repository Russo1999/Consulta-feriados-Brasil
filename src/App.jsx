
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Consulta from "./pages/Consulta";
import Resultados from "./pages/Resultados";

import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/feriados" element={<Consulta />} />

        <Route
          path="/feriados/:ano"
          element={<Resultados />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
