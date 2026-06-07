const userService = require("../services/user.service");
const { successResponse, errorResponse } = require("../utils/response");

// GET /api/user/stores
const getStores = async (req, res) => {
    try {
        const stores = await userService.getStores(req.user.id, req.query);
        return successResponse(res, 200, "Stores fetched", stores);
    } catch (err) {
        return errorResponse(res, 500, "Failed to fetch stores");
    }
};

// GET /api/user/my-ratings
const getMyRatings = async (req, res) => {
    try {
        const ratings = await userService.getMyRatings(req.user.id);
        return successResponse(res, 200, "My ratings fetched", ratings);
    } catch (err) {
        return errorResponse(res, 500, "Failed to fetch my ratings");
    }
};

// POST /api/user/ratings
const submitRating = async (req, res) => {
    try {
        const { storeId, rating } = req.body;
        const result = await userService.submitRating(req.user.id, storeId, rating);
        return successResponse(res, 201, "Rating submitted", result);
    } catch (err) {
        if (err.message === "Store not found") {
            return errorResponse(res, 404, err.message);
        }

        if (err.message === "You have already rated this store. Use update instead.") {
            return errorResponse(res, 409, err.message);
        }

        return errorResponse(res, 500, "Failed to submit rating");
    }
};

// PUT /api/user/ratings/:storeId
const updateRating = async (req, res) => {
    try {
        const { storeId } = req.params;
        const { rating } = req.body;

        const result = await userService.updateRating(req.user.id, storeId, rating);
        return successResponse(res, 200, "Rating updated", result);
    } catch (err) {
        if (err.message === "Store not found") {
            return errorResponse(res, 404, err.message);
        }

        if (err.message === "No existing rating found. Submit a rating first.") {
            return errorResponse(res, 404, err.message);
        }

        return errorResponse(res, 500, "Failed to update rating");
    }
};

// PATCH /api/user/password
const updatePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        await userService.updatePassword(req.user.id, currentPassword, newPassword);
        return successResponse(res, 200, "Password updated successfully");
    } catch (err) {
        if (err.message === "User not found") {
            return errorResponse(res, 404, err.message);
        }

        if (
            err.message === "Current password is incorrect" ||
            err.message === "New password must be different from current password"
        ) {
            return errorResponse(res, 400, err.message);
        }

        return errorResponse(res, 500, "Failed to update password");
    }
};

module.exports = {
    getStores,
    getMyRatings,
    submitRating,
    updateRating,
    updatePassword
};