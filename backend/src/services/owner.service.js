const bcrypt = require("bcryptjs");
const ownerRepo = require("../repositories/owner.repository");
const {
    findUserById,
    findUserByEmail,
    updatePasswordById
} = require("../repositories/user.repository");

const getDashboard = async (ownerId) => {
    const stores = await ownerRepo.getOwnerStores(ownerId);
    const ratings = await ownerRepo.getOwnerRatings(ownerId);
    return {
        stores,
        ratings
    };
};

const updatePassword = async (ownerId, currentPassword, newPassword) => {
    const user = await findUserById(ownerId);
    if (!user) {
        throw new Error("User not found");
    }
    if (currentPassword === newPassword) {
        throw new Error("New password must be different from current password");
    }
    const userWithPassword = await findUserByEmail(user.email);
    const matched = await bcrypt.compare(currentPassword, userWithPassword.password_hash);
    if (!matched) {
        throw new Error("Current password is incorrect");
    }
    const newHash = await bcrypt.hash(newPassword, 10);
    await updatePasswordById(ownerId, newHash);
};

module.exports = {
    getDashboard,
    updatePassword
};