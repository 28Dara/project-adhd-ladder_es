import express from "express";

const app = express();
const port = 3000;

app.get("/api/healthz", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Servidor escuchando en el puerto ${port}`);
});
