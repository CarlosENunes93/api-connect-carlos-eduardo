let usuarios = [
    {
        id: 1,
        nome: 'Carlos Eduardo',
        email: 'carlos@example.com'
    },
    {
        id: 2,
        nome: 'Maria Silva',
        email: 'maria@example.com'
    }
];

// Gera um novo ID incremental
function gerarNovoId() {
    if (usuarios.length === 0) {
        return 1;
    }

    const maiorId = Math.max(
        ...usuarios.map(usuario => usuario.id)
    );

    return maiorId + 1;
}

module.exports = {
    usuarios,
    gerarNovoId
};