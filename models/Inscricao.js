const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Inscricao = sequelize.define('Inscricao', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    inscricao_cancelada: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    data_cancelamento: {
        type: DataTypes.DATE
    }
});

module.exports = Inscricao;