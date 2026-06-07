const ownerService = require("../services/owner.service");
const { successResponse, errorResponse } = require("../utils/response");

const getDashboard = async (req, res) => {
    try {
        const data = await ownerService.getDashboard(req.user.id);
        return successResponse(res, 200, "Owner dashboard", data);
    } catch (err) {
        return errorResponse(res, 500, "Failed to fetch dashboard");
    }
};

const updatePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        await ownerService.updatePassword(req.user.id, currentPassword, newPassword);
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
    getDashboard,
    updatePassword
};