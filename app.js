const express = require("express");
const app = express();

app.use(express.json());

let usuarios = [];

let idUsuario = 1;

app.get("/usuarios", (req, res) => {
    res.json(usuarios); // listar usuarios
});

// Criar Usuario

app.post('/usuarios', (req, res) => {
    const { nome, status, email } = req.body;

    // Regra de negocio
    if (!nome || nome.trim === '' || !email || email.trim === '') {
        res.status(400).json({ // caso o email ou o nome não tenham sido preenchidos corretamente
            erro: 'Campos não Preenchidos'
        })
    }

    const novoUsuario = {
     
        id: idUsuario,
        nome,
        email,
        status: status || 'pendente' //caso não bote um status ele vai ficar pendente
        
    }

    usuarios.push(novoUsuario);
    idUsuario++;
})



// Pegar Usuario por Id

app.get('/usuario/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find((u) => u.id === id);

    if (!usuario) {
        res.status(404).json({ //Caso bote um usuario que não exista
            erro: "Usuario não encontrado",
        });
    }

    res.json(usuario)

});

// Deletar Usuario

app.delete('/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = usuarios.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            erro: 'Usuario não encontrado'
        })
    }

    usuarios.splice(index, 1);

    res.json({
        mensagem: 'usuario removido'
    })

})

// Atualizar Algo

app.put('/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, status, email } = req.body;

    const usuario = usuarios.find(u => u.id === id)

    if (!usuario) {
        return res.status(404).json({
            erro: 'Usuario não encontrado'
        });
    }

    if (!nome || nome.trim() === '' || !email || email.trim() === ''){
        return res.status(400).json({
            erro: 'Preencha todos os campos'
        })
    }

    usuario.nome = nome;
    usuario.email = email;
    usuario.status = status || usuario.status;

    res.json(usuario);
})

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
