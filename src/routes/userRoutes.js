const express = require('express');

const {
    listarUsuarios,
    buscarUsuarioPorId,
    criarUsuario,
    atualizarUsuario,
    removerUsuario
} = require('../controllers/userController');

const router = express.Router();

// GET /usuarios
router.get('/', listarUsuarios);

// GET /usuarios/:id
router.get('/:id', buscarUsuarioPorId);

// POST /usuarios
router.post('/', criarUsuario);

// PUT /usuarios/:id
router.put('/:id', atualizarUsuario);

// DELETE /usuarios/:id
router.delete('/:id', removerUsuario);

module.exports = router;