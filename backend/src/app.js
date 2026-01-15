const express = require ('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ mensaje: 'API funcionando 🚀'});
});

app.listen(5000, () => {
    console.log('servidor en http://localhost:5000');
});