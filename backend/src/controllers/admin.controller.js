const db = require("../config/db");

// Lấy danh sách user (chỉ ADMIN)
exports.getAllUsers = (req, res) => {
  const sql = "SELECT id, username, email, role, created_at FROM users";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};