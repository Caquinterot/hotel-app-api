import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

export const register = async (req, res) => {
  const { firstName, lastName, email, password, gender } = req.body;
  const exists = await User.findOne({ where: { email } });
  if (exists) return res.status(400).json({ message: 'Email already exists' });
  const hashed = await bcrypt.hash(password, 8);
  const user = await User.create({ firstName, lastName, email, password: hashed, gender });
  const { password: _p, ...rest } = user.toJSON();
  res.status(201).json(rest);
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
  res.json({ token });
};

export const listUsers = async (req, res) => {
  const users = await User.findAll({ attributes: { exclude: ['password'] } });
  res.json(users);
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  const user = await User.findByPk(id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  await user.destroy();
  res.status(204).send();
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { firstName, lastName, gender } = req.body;
  const user = await User.findByPk(id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.firstName = firstName ?? user.firstName;
  user.lastName = lastName ?? user.lastName;
  user.gender = gender ?? user.gender;
  await user.save();
  const { password: _p, ...rest } = user.toJSON();
  res.json(rest);
};
