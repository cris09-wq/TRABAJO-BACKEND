const db = require("../config/db");
const User = {
  create: async (nombre, email, password, rol) => {
    return await db.execute("INSERT INTO users (nombre, email, password, rol) VALUES (?, ?, ?, ?)", [nombre, email, password, rol]);
  },
  findByEmail: async (email) => {
    const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
    return rows[0];
  }
};
module.exports = User;
