import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js'; // ⬅️ ajuste conforme seu caminho real
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

//  Cadastro de usuário

// para testar
// {
//   "username": "Roberto",
//   "email": "roberto@test.com",
//   "password": "123456"
// }
router.post('/cadastro', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Verifica se já existe usuário com o mesmo e-mail
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'E-mail já cadastrado' });
    }

    // Criptografa a senha
    const hashedPassword = await bcrypt.hash(password, 10);

    // Cria novo usuário
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({ message: 'Usuário cadastrado com sucesso' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro ao tentar cadastrar usuário' });
  }
});



//  Login via usuário e senha

// para testar

// {
//   "email": "roberto@test.com",
//   "password": "123456"
// }

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Procura o usuário
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'E-mail não encontrado' });

    // Verifica senha
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Senha inválida' });

    // Gera token JWT
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ user, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro ao fazer login' });
  }
});


router.get('/lista-usuarios', async (req, res) => {
    try {
        const users = await User.find({}, '-password'); // Exclui o campo de senha
        res.status(200).json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Nenhum usuário cadastrado' });
    }
});

export default router;
