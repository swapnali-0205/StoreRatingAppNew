const jwt = require("jsonwebtoken");
const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Database Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "store_rating"
});

db.connect((err) => {
    if (err) {
        console.log("Database Error:", err);
    } else {
        console.log("Database Connected");
    }
});

// Test Route
app.get("/", (req, res) => {
    res.send("Store Rating API Running");
});

// Signup Route
app.post("/api/auth/signup", async (req, res) => {
    try {
        const { name, email, password, address } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users
            (name,email,password,address,role)
            VALUES (?,?,?,?,?)
        `;

        db.query(
            sql,
            [name, email, hashedPassword, address, "user"],
            (err, result) => {
                if (err) {
                    return res.status(500).json(err);
                }

                res.status(201).json({
                    message: "User Registered Successfully"
                });
            }
        );

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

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

            const isMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!isMatch) {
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
                message: "Login Successful",
                token,
                role: user.role
            });

        }
    );
});

app.post("/api/stores", (req, res) => {

    const { name, email, address } = req.body;

    db.query(
        "INSERT INTO stores (name,email,address) VALUES (?,?,?)",
        [name, email, address],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Store Added Successfully"
            });
        }
    );

});

app.get("/api/stores", (req, res) => {

    const sql = `
    SELECT
        stores.*,
        AVG(ratings.rating) AS average_rating
    FROM stores
    LEFT JOIN ratings
    ON stores.id = ratings.store_id
    GROUP BY stores.id
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });

});

app.post("/api/rate", (req, res) => {

    const sql = `
INSERT INTO ratings (user_id, store_id, rating)
VALUES (?, ?, ?)
ON DUPLICATE KEY UPDATE rating = ?
`;

db.query(
  sql,
  [user_id, store_id, rating, rating],
  (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Rating Saved Successfully"
    });
  }
);
});

app.get("/api/stores-ratings", (req, res) => {

    const sql = `
    SELECT
        stores.id,
        stores.name,
        stores.address,
        AVG(ratings.rating) AS average_rating
    FROM stores
    LEFT JOIN ratings
    ON stores.id = ratings.store_id
    GROUP BY stores.id
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });

});

app.get("/api/dashboard", (req, res) => {

    const sql = `
    SELECT
    (SELECT COUNT(*) FROM users) AS total_users,
    (SELECT COUNT(*) FROM stores) AS total_stores,
    (SELECT COUNT(*) FROM ratings) AS total_ratings
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result[0]);
    });

});

app.get("/api/store/:id/ratings", (req, res) => {

    const storeId = req.params.id;

    const sql = `
    SELECT
        users.name,
        users.email,
        ratings.rating
    FROM ratings
    JOIN users ON ratings.user_id = users.id
    WHERE ratings.store_id = ?
    `;

    db.query(sql, [storeId], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });

});



app.listen(5000, () => {
    console.log("Server Started On Port 5000");
  });