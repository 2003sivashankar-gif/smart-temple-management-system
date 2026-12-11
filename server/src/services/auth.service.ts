import db from "../database/db";
import jwt from "jsonwebtoken";

class AuthService {

    // ===========================
    // Login
    // ===========================

    async login(username: string, password: string) {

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

        const [rows]: any = await db.query(
            sql,
            [username]
        );

        if (rows.length === 0) {

            throw new Error(
                "Username not found"
            );

        }

        const user = rows[0];

        if (user.password !== password) {

            throw new Error(
                "Invalid password"
            );

        }

        const token = jwt.sign(

            {
                user_id: user.user_id,
                username: user.username,
                role: user.role_name
            },

            process.env.JWT_SECRET || "temple_secret",

            {
                expiresIn: "1d"
            }

        );

        return {

            message: "Login successful",

            token,

            user: {

                id: user.user_id,

                name: user.full_name,

                username: user.username,

                email: user.email,

                role: user.role_name

            }

        };

    }



    // ===========================
    // Register
    // ===========================

    async register(data: any) {

        const {

            full_name,
            email,
            phone,
            username,
            password,
            role

        } = data;


        let role_id;


        if (role === "Temple Staff") {

            role_id = 2;

        }

        else if (role === "Devotee") {

            role_id = 3;

        }

        else {

            throw new Error(
                "Invalid registration role"
            );

        }


        // Check existing username or email

        const checkUser = `

            SELECT *
            FROM users
            WHERE username = ?
            OR email = ?

        `;


        const [existing]: any = await db.query(

            checkUser,

            [
                username,
                email
            ]

        );


        if (existing.length > 0) {

            throw new Error(
                "Username or Email already exists"
            );

        }


        // Insert new user

        const sql = `

            INSERT INTO users
            (
                role_id,
                full_name,
                email,
                phone,
                username,
                password
            )

            VALUES
            (
                ?,?,?,?,?,?
            )

        `;


        await db.query(

            sql,

            [

                role_id,
                full_name,
                email,
                phone,
                username,
                password

            ]

        );


        return {

            message: "Registration successful"

        };

    }

}

export default new AuthService();