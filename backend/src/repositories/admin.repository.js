const { pool } = require("../config/database");

/* =========================
   DASHBOARD STATS
========================= */
const getDashboardStats = async () => {
    const [[{ totalUsers }]] = await pool.execute(
        `SELECT COUNT(*) AS totalUsers FROM users`
    );

    const [[{ totalStores }]] = await pool.execute(
        `SELECT COUNT(*) AS totalStores FROM stores`
    );

    const [[{ totalRatings }]] = await pool.execute(
        `SELECT COUNT(*) AS totalRatings FROM ratings`
    );

    return { totalUsers, totalStores, totalRatings };
};

/* =========================
   SYSTEM USERS MANAGEMENT
========================= */
const getAllUsers = async ({ name, email, address, role, sortBy = "name", order = "ASC" }) => {
    const allowedSort = ["name", "email", "address", "role", "created_at"];
    const safeSort = allowedSort.includes(sortBy) ? sortBy : "name";
    const safeOrder = order.toUpperCase() === "DESC" ? "DESC" : "ASC";

    let query = `
        SELECT id, name, email, address, role, created_at
        FROM users
        WHERE 1=1
    `;
    const params = [];

    if (name) {
        query += ` AND name LIKE ?`;
        params.push(`%${name}%`);
    }

    if (email) {
        query += ` AND email LIKE ?`;
        params.push(`%${email}%`);
    }

    if (address) {
        query += ` AND address LIKE ?`;
        params.push(`%${address}%`);
    }

    if (role) {
        query += ` AND role = ?`;
        params.push(role);
    }

    query += ` ORDER BY ${safeSort} ${safeOrder}`;

    const [rows] = await pool.execute(query, params);
    return rows;
};

const getUserByIdWithRating = async (id) => {
    const [rows] = await pool.execute(
        `
        SELECT 
            u.id,
            u.name,
            u.email,
            u.address,
            u.role,
            u.created_at,
            u.updated_at,
            COALESCE(ROUND(AVG(r.rating), 2), 0) AS storeOwnerRating
        FROM users u
        LEFT JOIN stores s ON s.owner_id = u.id
        LEFT JOIN ratings r ON r.store_id = s.id
        WHERE u.id = ?
        GROUP BY u.id, u.name, u.email, u.address, u.role, u.created_at, u.updated_at
        `,
        [id]
    );

    return rows[0] || null;
};

const createUserByAdmin = async ({ name, email, passwordHash, address, role }) => {
    const [result] = await pool.execute(
        `
        INSERT INTO users (name, email, password_hash, address, role)
        VALUES (?, ?, ?, ?, ?)
        `,
        [name, email, passwordHash, address, role]
    );

    return result.insertId;
};

const updateUser = async (id, fields) => {
    const allowedFields = ["name", "email", "address", "role"];
    const setClauses = [];
    const params = [];

    for (const key of allowedFields) {
        if (fields[key] !== undefined) {
            setClauses.push(`${key} = ?`);
            params.push(fields[key]);
        }
    }

    if (fields.passwordHash !== undefined) {
        setClauses.push(`password_hash = ?`);
        params.push(fields.passwordHash);
    }

    if (setClauses.length === 0) return;

    const query = `
        UPDATE users
        SET ${setClauses.join(", ")}
        WHERE id = ?
    `;
    params.push(id);

    await pool.execute(query, params);
};

const deleteUser = async (id) => {
    await pool.execute(
        `DELETE FROM users WHERE id = ?`,
        [id]
    );
};

/* =========================
   STORE LOCATIONS MANAGEMENT
========================= */
const getAllStores = async ({ name, email, address, sortBy = "name", order = "ASC" }) => {
    const allowedSort = ["name", "email", "address", "overallRating", "created_at"];
    const safeSort = allowedSort.includes(sortBy) ? sortBy : "name";
    const safeOrder = order.toUpperCase() === "DESC" ? "DESC" : "ASC";

    let query = `
        SELECT
            s.id,
            s.name,
            s.email,
            s.address,
            s.owner_id,
            s.created_at,
            s.updated_at,
            u.name AS ownerName,
            COALESCE(ROUND(AVG(r.rating), 2), 0) AS overallRating
        FROM stores s
        LEFT JOIN users u ON s.owner_id = u.id
        LEFT JOIN ratings r ON r.store_id = s.id
        WHERE 1=1
    `;
    const params = [];

    if (name) {
        query += ` AND s.name LIKE ?`;
        params.push(`%${name}%`);
    }

    if (email) {
        query += ` AND s.email LIKE ?`;
        params.push(`%${email}%`);
    }

    if (address) {
        query += ` AND s.address LIKE ?`;
        params.push(`%${address}%`);
    }

    query += `
        GROUP BY s.id, s.name, s.email, s.address, s.owner_id, s.created_at, s.updated_at, u.name
        ORDER BY ${safeSort === "overallRating" ? "overallRating" : `s.${safeSort}`} ${safeOrder}
    `;

    const [rows] = await pool.execute(query, params);
    return rows;
};

const getStoreById = async (id) => {
    const [rows] = await pool.execute(
        `
        SELECT
            s.id,
            s.name,
            s.email,
            s.address,
            s.owner_id,
            s.created_at,
            s.updated_at,
            u.name AS ownerName,
            u.email AS ownerEmail,
            COALESCE(ROUND(AVG(r.rating), 2), 0) AS overallRating
        FROM stores s
        LEFT JOIN users u ON s.owner_id = u.id
        LEFT JOIN ratings r ON r.store_id = s.id
        WHERE s.id = ?
        GROUP BY s.id, s.name, s.email, s.address, s.owner_id, s.created_at, s.updated_at, u.name, u.email
        `,
        [id]
    );

    return rows[0] || null;
};

const createStore = async ({ name, email, address, ownerId }) => {
    const [result] = await pool.execute(
        `
        INSERT INTO stores (name, email, address, owner_id)
        VALUES (?, ?, ?, ?)
        `,
        [name, email, address, ownerId]
    );

    return result.insertId;
};

const updateStore = async (id, fields) => {
    const setClauses = [];
    const params = [];

    if (fields.name !== undefined) {
        setClauses.push(`name = ?`);
        params.push(fields.name);
    }

    if (fields.email !== undefined) {
        setClauses.push(`email = ?`);
        params.push(fields.email);
    }

    if (fields.address !== undefined) {
        setClauses.push(`address = ?`);
        params.push(fields.address);
    }

    if (fields.ownerId !== undefined) {
        setClauses.push(`owner_id = ?`);
        params.push(fields.ownerId);
    }

    if (setClauses.length === 0) return;

    const query = `
        UPDATE stores
        SET ${setClauses.join(", ")}
        WHERE id = ?
    `;
    params.push(id);

    await pool.execute(query, params);
};

const deleteStore = async (id) => {
    await pool.execute(
        `DELETE FROM stores WHERE id = ?`,
        [id]
    );
};

/* =========================
   GLOBAL SYSTEM RATINGS FEED
========================= */
const getAllRatings = async () => {
    const [rows] = await pool.execute(
        `
        SELECT
            r.id,
            r.rating,
            r.created_at,
            r.updated_at,
            u.id AS userId,
            u.name AS userName,
            u.email AS userEmail,
            s.id AS storeId,
            s.name AS storeName,
            s.email AS storeEmail
        FROM ratings r
        INNER JOIN users u ON r.user_id = u.id
        INNER JOIN stores s ON r.store_id = s.id
        ORDER BY r.created_at DESC
        `
    );

    return rows;
};

module.exports = {
    getDashboardStats,
    getAllUsers,
    getUserByIdWithRating,
    createUserByAdmin,
    updateUser,
    deleteUser,
    getAllStores,
    getStoreById,
    createStore,
    updateStore,
    deleteStore,
    getAllRatings
};