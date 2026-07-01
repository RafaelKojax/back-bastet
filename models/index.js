const sequelize = require('../config/database');
const Aluno = require('./Aluno');
const Curso = require('./Curso');
const Inscricao = require('./Inscricao');

Aluno.belongsToMany(Curso, { through: Inscricao, foreignKey: 'alunoId' });
Curso.belongsToMany(Aluno, { through: Inscricao, foreignKey: 'cursoId' });

module.exports = { sequelize, Aluno, Curso, Inscricao };