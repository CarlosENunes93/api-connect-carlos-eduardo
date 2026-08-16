const express = require('express');

const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = 3000;

// Middleware para interpretar requisições no formato JSON
app.use(express.json());

// Rota inicial para verificar se a API está funcionando
app.get('/', (req, res) => {
    return res.status(200).json({
        mensagem: 'API Connect funcionando corretamente.'
    });
});

// Rotas de gerenciamento de usuários
app.use('/usuarios', userRoutes);

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`);
});