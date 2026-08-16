const { usuarios, gerarNovoId } = require('../data/users');

// GET /usuarios
// Lista todos os usuários
function listarUsuarios(req, res) {
    return res.status(200).json({
        data: usuarios
    });
}

// GET /usuarios/:id
// Busca um usuário específico pelo ID
function buscarUsuarioPorId(req, res) {
    const id = Number(req.params.id);

    const usuario = usuarios.find(usuario => usuario.id === id);

    if (!usuario) {
        return res.status(404).json({
            error: 'Usuário não encontrado.'
        });
    }

    return res.status(200).json({
        data: usuario
    });
}

// POST /usuarios
// Cadastra um novo usuário
function criarUsuario(req, res) {
    const { nome, email } = req.body;

    // Validação dos campos obrigatórios
    if (!nome || !email) {
        return res.status(400).json({
            error: 'Os campos nome e email são obrigatórios.'
        });
    }

    // Validação do tipo dos dados
    if (typeof nome !== 'string' || typeof email !== 'string') {
        return res.status(400).json({
            error: 'Os campos nome e email devem ser textos.'
        });
    }

    // Impede valores vazios
    if (nome.trim() === '' || email.trim() === '') {
        return res.status(400).json({
            error: 'Os campos nome e email não podem estar vazios.'
        });
    }

    // Criação do novo usuário
    const novoUsuario = {
        id: gerarNovoId(),
        nome: nome.trim(),
        email: email.trim()
    };

    usuarios.push(novoUsuario);

    return res.status(201).json({
        data: novoUsuario
    });
}

// PUT /usuarios/:id
// Atualiza um usuário existente
function atualizarUsuario(req, res) {
    const id = Number(req.params.id);

    const indice = usuarios.findIndex(usuario => usuario.id === id);

    if (indice === -1) {
        return res.status(404).json({
            error: 'Usuário não encontrado.'
        });
    }

    const { nome, email } = req.body;

    // Validação dos campos obrigatórios
    if (!nome || !email) {
        return res.status(400).json({
            error: 'Os campos nome e email são obrigatórios.'
        });
    }

    // Validação do tipo dos dados
    if (typeof nome !== 'string' || typeof email !== 'string') {
        return res.status(400).json({
            error: 'Os campos nome e email devem ser textos.'
        });
    }

    // Impede valores vazios
    if (nome.trim() === '' || email.trim() === '') {
        return res.status(400).json({
            error: 'Os campos nome e email não podem estar vazios.'
        });
    }

    // Atualiza os dados mantendo o ID original
    usuarios[indice] = {
        id: usuarios[indice].id,
        nome: nome.trim(),
        email: email.trim()
    };

    return res.status(200).json({
        data: usuarios[indice]
    });
}

// DELETE /usuarios/:id
// Remove um usuário existente
function removerUsuario(req, res) {
    const id = Number(req.params.id);

    const indice = usuarios.findIndex(usuario => usuario.id === id);

    if (indice === -1) {
        return res.status(404).json({
            error: 'Usuário não encontrado.'
        });
    }

    usuarios.splice(indice, 1);

    return res.status(204).send();
}

// Exporta os controladores para serem utilizados pelas rotas
module.exports = {
    listarUsuarios,
    buscarUsuarioPorId,
    criarUsuario,
    atualizarUsuario,
    removerUsuario
};