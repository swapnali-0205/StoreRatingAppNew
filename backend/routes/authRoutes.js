const express = require("express");
const router = express.Router();
const { signup } = require("../controllers/authController");

router.post("/signup", signup);

module.exports = router;

const jwt = require("jsonwebtoken");

app.post("/api/auth/login", (req, res) => {

    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length === 0) {
                return res.status(404).json({
                    message: "User Not Found"
                });
            }

            const user = result[0];

            const match = await bcrypt.compare(
                password,
                user.password
            );

            if (!match) {
                return res.status(400).json({
                    message: "Invalid Password"
                });
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                "secretkey",
                {
                    expiresIn: "1d"
                }
            );

            res.json({
                token,
                role: user.role,
                name: user.name
            });
        }
    );
});