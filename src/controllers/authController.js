const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
exports.register = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await User.create(nombre, email, hashed, rol || "comprador");
    res.status(201).json({ message: "Usuario registrado" });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findByEmail(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);
    res.json({ token });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
