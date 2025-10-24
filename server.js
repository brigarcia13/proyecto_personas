const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

const personas = [
  {id: 1, nombre: "Bri", apellido: "García", edad: 22, correo: "bri@gmail.com"},
  {id: 2, nombre: "Andy", apellido: "López", edad: 25, correo: "andy@gmail.com"}
];

app.get('/personas', (req, res) => {
  res.json(personas);
});

app.listen(3000, () => console.log("Servidor corriendo en http://localhost:3000"));
