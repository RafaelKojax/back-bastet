const express = require('express');
const router = express.Router();

const usuarioController = require('./controllers/usuarioController');
const cursoController = require('./controllers/cursoController');

const verificarToken = require('./middlewares/auth');


router.post('/usuarios', usuarioController.criarConta);

router.post('/login', usuarioController.login);

router.get('/cursos', cursoController.listarCursos);


router.post('/cursos/:idCurso', verificarToken, cursoController.fazerInscricao);

router.delete('/curso/:idCurso', verificarToken, cursoController.cancelarInscricao);

router.get('/:idUsuario', verificarToken, cursoController.listarCursosInscritos);

module.exports = router;