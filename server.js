const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

let contador = 0;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/contador', (req, res) => {
  res.json({ contador });
});

app.post('/clicar', (req, res) => {
  contador++;
  res.json({ contador });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
