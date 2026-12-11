const db = require("../database/db");
const jwt = require("jsonwebtoken");


// ============================
// LOGIN
// ============================

exports.login = (req, res) => {

    const { username, password } = req.body;

    const sql = `
        SELECT
            users.user_id,
            users.username,
            users.password,
            users.full_name,
            users.email,
            roles.role_name
        FROM users
        JOIN roles
            ON users.role_id = roles.role_id
        WHERE users.username = ?
    `;

    db.query(sql, [username], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(401).json({
                message: "Username not found"
            });
        }

        const user = result[0];

        if (user.password !== password) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: user.user_id,
                username: user.username,
                role: user.role_name
            },
            process.env.JWT_SECRET || "temple_secret",
            {
                expiresIn: "1d"
            }
        );

        res.json({

            message: "Login Successful",

            token,

            user: {

                id: user.user_id,

                name: user.full_name,

                username: user.username,

                email: user.email,

                role: user.role_name

            }

        });

    });

};


// ============================
// REGISTER
// ============================

exports.register = (req, res) => {

    const {

        full_name,
        email,
        phone,
        username,
        password,
        role

    } = req.body;

    let role_id;

    if (role === "Temple Staff") {

        role_id = 2;

    }
    else if (role === "Devotee") {

        role_id = 3;

    }
    else {

        return res.status(400).json({
            message: "Invalid role selected"
        });

    }


    const checkSql =
        "SELECT * FROM users WHERE username=? OR email=?";

    db.query(

        checkSql,

        [username, email],

        (err, result) => {

            if (err) {

                return res.status(500).json(err);

            }

            if (result.length > 0) {

                return res.status(400).json({

                    message: "Username or Email already exists"

                });

            }

            const insertSql = `
                INSERT INTO users
                (
                    role_id,
                    full_name,
                    email,
                    phone,
                    username,
                    password
                )
                VALUES (?,?,?,?,?,?)
            `;

            db.query(

                insertSql,

                [

                    role_id,
                    full_name,
                    email,
                    phone,
                    username,
                    password

                ],

                (err) => {

                    if (err) {

                        return res.status(500).json(err);

                    }

                    res.status(201).json({

                        message: "Registration Successful"

                    });

                }

            );

        }

    );

};


// ============================
// LOGOUT
// ============================

exports.logout = (req, res) => {

    res.json({

        message: "Logged out successfully"

    });

};