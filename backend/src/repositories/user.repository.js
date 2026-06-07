const { pool } = require("../config/database");

const findUserByEmail = async (email) => {
    const [rows] = await pool.execute(
        `
        SELECT
            id,
            name,
            email,
            password_hash,
            address,
            role,
            created_at,
            updated_at
        FROM users
        WHERE email = ?
        `,
        [email]
    );

    return rows[0] || null;
};

const findUserById = async (id) => {
    const [rows] = await pool.execute(
        `
        SELECT
            id,
            name,
            email,
            address,
            role,
            created_at,
            updated_at
        FROM users
        WHERE id = ?
        `,
        [id]
    );

    return rows[0] || null;
};

const createUser = async ({ name, email, passwordHash, address, role = "USER" }) => {
    const [result] = await pool.execute(
        `
        INSERT INTO users (
            name,
            email,
            password_hash,
            address,
            role
        )
        VALUES (?, ?, ?, ?, ?)
        `,
        [name, email, passwordHash, address, role]
    );

    return result.insertId;
};

const updatePasswordById = async (id, passwordHash) => {
    const [result] = await pool.execute(
        `
        UPDATE users
        SET password_hash = ?
        WHERE id = ?
        `,
        [passwordHash, id]
    );

    return result.affectedRows;
};

module.exports = {
    findUserByEmail,
    findUserById,
    createUser,
    updatePasswordById
};