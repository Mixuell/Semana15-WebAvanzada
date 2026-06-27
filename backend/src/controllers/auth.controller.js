const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Role, User } = require('../models');

const signToken = (user, role) =>
  jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: role.name,
    },
    process.env.JWT_SECRET || 'mini-marketplace-secret',
    { expiresIn: '8h' }
  );

const authResponse = (user, role) => ({
  token: signToken(user, role),
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: role.name,
  },
});

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Nombre, correo y password son obligatorios' });
    }

    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(409).json({ message: 'El correo ya esta registrado' });
    }

    const role = await Role.findOne({ where: { name: 'CUSTOMER' } });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      RoleId: role.id,
    });

    return res.status(201).json(authResponse(user, role));
  } catch (error) {
    return res.status(500).json({ message: 'Error al registrar usuario', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email }, include: Role });

    if (!user) {
      return res.status(401).json({ message: 'Credenciales invalidas' });
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return res.status(401).json({ message: 'Credenciales invalidas' });
    }

    return res.json(authResponse(user, user.Role));
  } catch (error) {
    return res.status(500).json({ message: 'Error al iniciar sesion', error: error.message });
  }
};

module.exports = {
  login,
  register,
};
