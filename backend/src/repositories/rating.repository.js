const { pool } = require("../config/database");

const findRatingByUserAndStore = async (userId, storeId) => {
    const [rows] = await pool.execute(
        `
        SELECT
            id,
            user_id,
            store_id,
            rating,
            created_at,
            updated_at
        FROM ratings
        WHERE user_id = ? AND store_id = ?
        `,
        [userId, storeId]
    );

    return rows[0] || null;
};

const createRating = async (userId, storeId, rating) => {
    const [result] = await pool.execute(
        `
        INSERT INTO ratings (
            user_id,
            store_id,
            rating
        )
        VALUES (?, ?, ?)
        `,
        [userId, storeId, rating]
    );

    return result.insertId;
};

const updateRatingByUserAndStore = async (userId, storeId, rating) => {
    const [result] = await pool.execute(
        `
        UPDATE ratings
        SET rating = ?
        WHERE user_id = ? AND store_id = ?
        `,
        [rating, userId, storeId]
    );

    return result.affectedRows;
};

const getRatingsByUserId = async (userId) => {
    const [rows] = await pool.execute(
        `
        SELECT
            r.id,
            r.store_id AS storeId,
            s.name AS storeName,
            s.address AS storeAddress,
            r.rating,
            r.created_at,
            r.updated_at
        FROM ratings r
        INNER JOIN stores s
            ON s.id = r.store_id
        WHERE r.user_id = ?
        ORDER BY r.updated_at DESC, r.created_at DESC
        `,
        [userId]
    );

    return rows;
};

module.exports = {
    findRatingByUserAndStore,
    createRating,
    updateRatingByUserAndStore,
    getRatingsByUserId
};