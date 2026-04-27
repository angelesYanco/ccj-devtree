//const express = require('express'); // CJS CommonJS
import express from 'express'; // ESM EcmaScript Modules

const app = express();

// Routing
app.get('/', (req, res) => {
  res.send('Hola mundo en Express');
});

app.get('/ecommerce', (req, res) => {
  res.send('Este es el Ecommerce');
});

app.get('/blog', (req, res) => {
  res.send('Este es el Blog');
});

app.get('/nosotros', (req, res) => {
  res.send('Esta es la página de nosotros');
});

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log('Server is running on port: ', port);
});
