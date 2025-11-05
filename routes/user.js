import express from 'express'

const router = express.Router();

// Cadastro de usuário
router.post('/cadastro', async (req, res) => {
    try{
        const {username, email, password } = req.body;

        const HashedPassword = await bcrypt.hash(password, 10);
        const NewUser = new User({username, email, password : HashedPassword})
        await NewUser.save();
        res.status(201).json({ message: 'Usuário cadastrado com sucesso' });
    } 
    catch(error){
        res.status(500).json({ message: 'Erro no servidor' });
    }
})