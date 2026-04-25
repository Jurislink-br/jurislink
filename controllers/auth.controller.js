import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { AuthService } from '../services/auth.service.js';

export async function register(req, res, next) {
  try {
    const user = await AuthService.createUser(req.body);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    const user = await AuthService.findByEmail(email);

    if (!user) return res.status(400).json({ error: 'Usuário não encontrado' });

    const valid = await bcrypt.compare(password, user.password_hash);

    if (!valid) return res.status(400).json({ error: 'Senha inválida' });

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token });
  } catch (err) {
    next(err);
  }
}