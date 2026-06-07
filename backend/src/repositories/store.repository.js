const { pool } = require("../config/database");

const getStoresForUser = async (userId, filters = {}) => {
    const {
        name,
        address,
        sortBy = "name",
        order = "asc"
    } = filters;

    const allowedSortFields = {
        name: "s.name",
        address: "s.address",
        overallRating: "overallRating",
        userSubmittedRating: "userSubmittedRating",
        created_at: "s.created_at"
    };

    const safeSort = allowedSortFields[sortBy] || "s.name";
    const safeOrder = String(order).toUpperCase() === "DESC" ? "DESC" : "ASC";

    let query = `
        SELECT
            s.id,
            s.name,
            s.email,
            s.address,
            s.created_at,
            s.updated_at,
            ROUND(AVG(r.rating), 2) AS overallRating,
            mr.rating AS userSubmittedRating
        FROM stores s
        LEFT JOIN ratings r
            ON r.store_id = s.id
        LEFT JOIN ratings mr
            ON mr.store_id = s.id
            AND mr.user_id = ?
        WHERE 1 = 1
    `;

    const params = [userId];

    if (name) {
        query += ` AND s.name LIKE ?`;
        params.push(`%${name}%`);
    }

    if (address) {
        query += ` AND s.address LIKE ?`;
        params.push(`%${address}%`);
    }

    query += `
        GROUP BY
            s.id, s.name, s.email, s.address, s.created_at, s.updated_at, mr.rating
        ORDER BY ${safeSort} ${safeOrder}
    `;

    const [rows] = await pool.execute(query, params);
    return rows;
};

const findStoreById = async (storeId) => {
    const [rows] = await pool.execute(
        `
        SELECT
            id,
            name,
            email,
            address,
            owner_id,
            created_at,
            updated_at
        FROM stores
        WHERE id = ?
        `,
        [storeId]
    );

    return rows[0] || null;
};

module.exports = {
    getStoresForUser,
    findStoreById
};