const db = require("../config/db");
const bcrypt = require("bcryptjs");

exports.signup = async (req, res) => {

  const { name, email, password, address } = req.body;

  try {

    const hashedPassword =
      await bcrypt.hash(password, 10);

    db.query(
      `INSERT INTO users
      (name,email,password,address,role)
      VALUES (?,?,?,?,?)`,
      [name, email, hashedPassword, address, "user"],
      (err, result) => {

        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message: "User Registered Successfully"
        });
      }
    );

  } catch (error) {
    res.status(500).json(error);
  }
};