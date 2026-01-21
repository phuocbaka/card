const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* ======================
   REGISTER
====================== */
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // 1️⃣ Validate input
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Missing required fields"
      });
    }

    // 2️⃣ Check email exists
    db.query(
      "SELECT id FROM users WHERE email = ?",
      [email],
      async (err, results) => {
        if (err) return res.status(500).json(err);

        if (results.length > 0) {
          return res.status(400).json({
            message: "Email already exists"
          });
        }

        // 3️⃣ Hash password
        const hash = await bcrypt.hash(password, 10);

        // 4️⃣ Insert user
        db.query(
          "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)",
          [username, email, hash, "user"], // ❗ mặc định user
          (err) => {
            if (err) return res.status(500).json(err);

            res.json({
              message: "Register success"
            });
          }
        );
      }
    );
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/* ======================
   LOGIN
====================== */
exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Missing email or password" });
  }

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, results) => {
      if (err) return res.status(500).json(err);
      if (results.length === 0) {
        return res.status(401).json({ message: "User not found" });
      }

      const user = results[0];
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(401).json({ message: "Wrong password" });
      }

      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
          role: user.role,
        },
        process.env.JWT_SECRET || "secret123",
        { expiresIn: "1d" }
      );

      res.json({
        message: "Login success",
        token,
      });
    }
  );
};
/* ======================
   admin
====================== */
exports.adminLogin = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Missing email or password" });
  }

  db.query(
    "SELECT * FROM users WHERE email = ? AND role = 'admin'",
    [email],
    async (err, results) => {
      if (err) return res.status(500).json(err);

      if (results.length === 0) {
        return res.status(403).json({
          message: "You are not allowed to access admin panel"
        });
      }

      const admin = results[0];
      const isMatch = await bcrypt.compare(password, admin.password);

      if (!isMatch) {
        return res.status(401).json({ message: "Wrong password" });
      }

      const token = jwt.sign(
        {
          id: admin.id,
          email: admin.email,
          role: admin.role,
        },
        process.env.JWT_SECRET || "secret123",
        { expiresIn: "1d" }
      );

      res.json({
        message: "Admin login success",
        token,
      });
    }
  );
};
