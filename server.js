const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const { sequelize } = require('./models');

const rotas = require('./routes');

const app = express();

app.use(cors({ origin: true, credentials: true}));
app.use(express.json());
app.use(cookieParser());

app.use(rotas);

app.get('/', (req, res) => {
    res.json({ mensagem: 'API de Cursos rodando perfeitamente!' });
});

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true }).then(() => {
    console.log('Banco de dados conectado e sincronizado com sucesso!');
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });
}).catch((erro) => {
    console.error('Erro ao conectar com o banco de dados:', erro);
});