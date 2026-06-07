const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const bcrypt = require("bcryptjs");
const { pool } = require("../config/database");
const { authenticate } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");
const { validate } = require("../middleware/validation.middleware");
const { successResponse, errorResponse } = require("../utils/response");

router.put(
    "/change-password",
    authenticate,
    authorize("USER", "STORE_OWNER"),
    [
        body("password")
            .isLength({ min: 8, max: 16 }).withMessage("Password length must stretch 8-16 characters")
            .matches(/[A-Z]/).withMessage("Password requires an uppercase letter")
            .matches(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/).withMessage("Password requires a special character")
    ],
    validate,
    async (req, res) => {
        try {
            const hashed = await bcrypt.hash(req.body.password, 10);
            await pool.execute("UPDATE users SET password_hash = ? WHERE id = ?", [hashed, req.user.id]);
            return successResponse(res, 200, "Password modified successfully.");
        } catch (err) {
            return errorResponse(res, 500, "Database exception modifying account password.");
        }
    }
);

router.get(
    "/stores",
    authenticate,
    authorize("USER"),
    async (req, res) => {
        try {
            const { name, address, sortBy = "name", order = "ASC" } = req.query;
            const allowedSorts = ["name", "address", "overallRating"];
            const cleanSort = allowedSorts.includes(sortBy) ? sortBy : "name";
            const cleanOrder = order.toUpperCase() === "DESC" ? "DESC" : "ASC";

            let queryStr = `
                SELECT s.id, s.name, s.email, s.address,
                       COALESCE(ROUND(AVG(r.rating), 1), 0) AS overallRating,
                       MAX(CASE WHEN r.user_id = ? THEN r.rating ELSE NULL END) AS userRating
                FROM stores s
                LEFT JOIN ratings r ON s.id = r.store_id
                WHERE 1=1
            `;
            const params = [req.user.id];

            if (name) { queryStr += ` AND s.name LIKE ?`; params.push(`%${name}%`); }
            if (address) { queryStr += ` AND s.address LIKE ?`; params.push(`%${address}%`); }

            queryStr += ` GROUP BY s.id, s.name, s.email, s.address, s.owner_id ORDER BY ${cleanSort === "overallRating" ? "overallRating" : `s.${cleanSort}`} ${cleanOrder}`;

            const [stores] = await pool.execute(queryStr, params);
            return successResponse(res, 200, "Stores fetched successfully.", stores);
        } catch (err) {
            return errorResponse(res, 500, "Database error retrieving store lists.");
        }
    }
);

router.post(
    "/ratings",
    authenticate,
    authorize("USER"),
    [
        body("storeId").notEmpty().withMessage("Store reference identification parameter required"),
        body("rating").isInt({ min: 1, max: 5 }).withMessage("Rating scales between 1 and 5 only")
    ],
    validate,
    async (req, res) => {
        try {
            const { storeId, rating } = req.body;
            const [existing] = await pool.execute("SELECT id FROM ratings WHERE user_id = ? AND store_id = ?", [req.user.id, storeId]);

            if (existing.length > 0) {
                await pool.execute("UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?", [rating, req.user.id, storeId]);
                return successResponse(res, 200, "Rating updated successfully.");
            } else {
                await pool.execute("INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)", [req.user.id, storeId, rating]);
                return successResponse(res, 200, "Rating registered successfully.");
            }
        } catch (err) {
            return errorResponse(res, 500, "Failed to submit rating.");
        }
    }
);

module.exports = router;