const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(403).json({ mensagem: 'Acesso negado. Usuário não autenticado.'});
    }

    try {
        const decodificado = jwt.verify(token, process.env.JWT_SECRET);

        req.usuario = decodificado;

        next();
    } catch (error) {
        return res.status(403).json({ mensagem: 'Token inválido ou expirado.' });
    }
};

module.exports = verificarToken;