const { Aluno } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.criarConta = async (req, res) => {
    try {
        const { nome, email, senha, nascimento } = req.body;

        if (!nome || !email || !senha || !nascimento) {
            return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios.' });
        }

        const usuarioExiste = await Aluno.findOne({ 
            where: { email }
            });

            if (usuarioExiste) {
                return res.status(400).json({ mensagem: 'Este e-mail já está em uso.' });
            }

            const salt = await bcrypt.genSalt(10);
            const senhaCriptografada = await bcrypt.hash(senha, salt);

            await Aluno.create({
                nome,
                email,
                senha: senhaCriptografada,
                nascimento
            });

            return res.status(200).json({ mensagem: 'Conta criada com sucesso!' });
    } catch (error) {
        return res.status(400).json({ mensagem: 'Motivo da falha: ' + error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, senha } = req.body;

        const aluno = await Aluno.findOne({
            where: { email }
        });

        if (!aluno) {
            return res.status(400).json({ mensagem: 'E-mail ou senha incorretos' });
        }

        const senhaValida = await bcrypt.compare(senha, aluno.senha);
        if (!senhaValida) {
            return res.status(400).json({ mensagem: 'E-mail ou senha incorretos.' });
        }

        const token = jwt.sign(
            { id: aluno.id, email: aluno.email },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.cookie('token', token, {
            httpOnly:true,
            secure: false,
            sameSite: 'lax'
        });

        return res.status(200).json({
            mensagem: 'Login realizado com sucesso!',
            usuario: { id: aluno.id, nome: aluno.nome, email: aluno.email }
        });
    } catch (error) {
        return res.status(400).json({ mensagem: 'Motivo da falha: ' + error.message });
    }
};