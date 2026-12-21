import { useState, useEffect } from "react";

function App() {
  const [serverStatus, setServerStatus] = useState("Conectando...");
  useEffect(() => {
    fetch("/api/healthz")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error en la respuesta del servidor");
        }
        return response.json();
      })
      .then((data) => {
        if (data.status === "ok") {
          setServerStatus("Servidor en línea");
        } else {
          setServerStatus("Servidor no disponible");
        }
      })
      .catch((error) => {
        console.error("Error al obtener el estado del servidor:", error);
        setServerStatus("Error al conectar con el servidor");
      });
  }, []);

  return (
    <>
      <section>
        <h1>ADHD Ladder ES</h1>
        <p id="server-status">{serverStatus}</p>
      </section>
    </>
  );
}

export default App;
