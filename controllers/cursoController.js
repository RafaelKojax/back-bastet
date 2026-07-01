const { Curso, Aluno, Inscricao } = require('../models');
const { Op } = require('sequelize');

exports.listarCursos = async(req, res) =>  {
    try {
        const filtro = req.query.filtro || '';
        const hoje = new Date();

        const cursos = await Curso.findAll({
            where: {
                nome: { [Op.like]: `%${filtro}%` },
                inicio: { [Op.gt]: hoje }
            }
        });

        const cursosFormatados = cursos.map(curso => ({
            id: curso.id,
            nome: curso.nome,
            descricao: curso.descricao,
            capa: curso.capa,
            inscricoes:curso.inscricoes,
            inicio: curso.inicio,
            inscrito: false
        }));

        return res.status(200).json(cursosFormatados);
    } catch (erro) {
        return res.status(400).json({ message: 'Erro ao listar cursos: ' + erro.message })
    }
};

exports.fazerInscricao = async (req, res) => {
    try {
        const { idCurso } = req.params;
        const idUsuario = req.usuario.id;
        const curso = await Curso.findByPk(idCurso);
        if (!curso) return res.status(404).json({ mensagem: 'Curso não encontrado.' });

        const inscricaoExistente = await Inscricao.findOne ({
            where: { alunoId: idUsuario, cursoId: idCurso } 
        });

        if (inscricaoExistente) {
            if (inscricaoExistente.inscricao_cancelada) {
                return res.status(400).json({ mensagem: 'Você cancelou esta inscrição anteriormente e não pode se inscrever novamente.' });
            }
            return res.status(400).json({ mensagem: 'Você já está inscrito neste curso.' });
        }
        
        await Inscricao.create({ alunoId: idUsuario, cursoId: idCurso });

        await curso.increment('inscricoes');

        return res.status(200).json({ mensagem: 'Inscrição realizada com sucesso!' });
    } catch (erro) {
        return res.status(400).json({ mensagem: 'Erro na inscrição: ' + erro.message });
    }
};

exports.cancelarInscricao = async (req, res) => {
    try {
        const { idCurso } = req.params;
        const idUsuario = req.usuario.id;

        const inscricao = await Inscricao.findOne ({
            where: { alunoId: idUsuario, cursoId: idCurso }
        });
        
        if (!inscricao) return res.status(404).json({ mensagem: 'Inscrição não encontrada.' });

        inscricao. inscricao_cancelada = true;
        inscricao.data_cancelamento = new Date();
        await inscricao.save();

        return res.status(200).json({ mensagem: 'Inscrição cancelada com sucesso.' });
    } catch (erro) {
        return res.status(400).json({ mensagem: 'Erro ao cancelar inscrição: ' + erro.message });
    }
};

exports.listarCursosInscritos = async (req, res) =>  {
    try {
        const { idUsuario } = req.params;

        if (parseInt(idUsuario) !== req.usuario.id) {
            return res.status(403).json({ mensagem: 'Acesso negado. Você não tem permissão para ver este dados.' });
        }
        
        const aluno = await Aluno.findByPk(idUsuario, {
            include: [{
                model: Curso,
                through: { attributes: ['inscricao_cancelada'] }
            }]
        });
        if (!aluno) return res.status(404).json({ mensagem: 'Aluno não encontrado.' });

        const cursosFormatados = aluno.Cursos.map(curso => ({
            id: curso.id,
            nome: curso.nome,
            descricao: curso.descricao,
            capa: curso.capa,
            inscricoes: curso.inscricoes,
            inicio: curso.inicio,
            inscricao_cancelada: curso.Inscricao.inscricao_cancelada,
            inscricao: true
        }));

        return res.status(200).json(cursosFormatados);
    } catch (erro) {
        return res.status(400).json({ mensagem: 'Erro ao buscar suas inscrições: ' + erro.message });
    }
};