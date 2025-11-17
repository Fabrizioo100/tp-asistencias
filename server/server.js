// importar paquetes de npm
const express = require('express');
const mysql   = require('mysql');
const cors    = require('cors');
const morgan  = require('morgan');

// config vars
const PORT = process.env.PORT || 3000;

// creo el objeto app
const app = express();

// vamos a usar cors en toda la app
app.use(cors());
// vamos a usar morgan tambien en toda la app
app.use(morgan('dev'));
// decirle a Express que parsee los cuerpos en JSON
app.use(express.json());

// conectarse a mysql usando el driver de npm
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'alumnos'
});

connection.connect(() => console.log('Base de datos conectada'));
/*
// =========== RUTAS ===========
app.get('/alumnos', (req, res) => {
  connection.query('SELECT * FROM alumnos', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Error al obtener alumnos' });
    }
    res.json(results);
  });

});
app.get('/materias', (req, res) => {
  connection.query('SELECT * FROM materias', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Error al obtener materias' });
    }
    res.json(results);
  });
  
});

*/
app.get('/cursos', (req, res) => {
  connection.query('SELECT * from cursos', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Error al obtener cursos' });
    }
    res.json(results);
  });
});








// =========== LEVANTAR SERVIDOR ===========
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});


