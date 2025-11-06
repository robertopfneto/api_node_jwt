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
        res.status(500).json({ message: 'Erro tentar cadastrar usuário' });
    }
})

// login via usuario e senha

const jwt = require('jsonwebtoken');
const bcrypt= require('bcrypt');
const User = User;

router.post('/login', async(req,res) => {

    try{
        const {username, email, password } = req.body;

        // procurando pelo email
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).send('Email não validado')
        }
        
        // verificando senha
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(400).send('Senha incorreta');
        }
        
        // criando token de autenticação
        const token = jwt.sign({
            userId : user._id, 
            role : user.role}, 
            process.env.JWT_SECRET, 
            {expiresIn: '1h'}
        );
        res.json({token});
    }
    catch(error){
        res.status(500).json({message : 'Erro ao fazer login'})
    }

})
