const { pool } = require("../config/database");

const getOwnerStores = async (ownerId) => {
    const [rows] = await pool.execute(
        `
        SELECT
            s.id,
            s.name,
            s.address,
            s.email,
            COALESCE(ROUND(AVG(r.rating), 1), 0) AS averageRating,
            COUNT(r.id) AS totalRatings
        FROM stores s
        LEFT JOIN ratings r ON r.store_id = s.id
        WHERE s.owner_id = ?
        GROUP BY s.id, s.name, s.address, s.email
        ORDER BY s.name ASC
        `,
        [ownerId]
    );
    return rows;
};

const getOwnerRatings = async (ownerId) => {
    const [rows] = await pool.execute(
        `
        SELECT
            r.id,
            r.rating,
            r.created_at,
            u.id AS userId,
            u.name AS userName,
            u.email AS userEmail,
            s.id AS storeId,
            s.name AS storeName
        FROM ratings r
        INNER JOIN stores s ON r.store_id = s.id
        INNER JOIN users u ON r.user_id = u.id
        WHERE s.owner_id = ?
        ORDER BY r.created_at DESC
        `,
        [ownerId]
    );
    return rows;
};

module.exports = {
    getOwnerStores,
    getOwnerRatings
};