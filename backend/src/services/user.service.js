const bcrypt = require("bcryptjs");
const storeRepo = require("../repositories/store.repository");
const ratingRepo = require("../repositories/rating.repository");
const {
    findUserById,
    findUserByEmail,
    updatePasswordById
} = require("../repositories/user.repository");

const getStores = (userId, filters) => {
    return storeRepo.getStoresForUser(userId, filters);
};

const getMyRatings = async (userId) => {
    return ratingRepo.getRatingsByUserId(userId);
};

const submitRating = async (userId, storeId, rating) => {
    const store = await storeRepo.findStoreById(storeId);

    if (!store) {
        throw new Error("Store not found");
    }

    const existing = await ratingRepo.findRatingByUserAndStore(userId, storeId);

    if (existing) {
        throw new Error("You have already rated this store. Use update instead.");
    }

    const id = await ratingRepo.createRating(userId, storeId, rating);

    return {
        id,
        userId,
        storeId: Number(storeId),
        rating
    };
};

const updateRating = async (userId, storeId, rating) => {
    const store = await storeRepo.findStoreById(storeId);

    if (!store) {
        throw new Error("Store not found");
    }

    const existing = await ratingRepo.findRatingByUserAndStore(userId, storeId);

    if (!existing) {
        throw new Error("No existing rating found. Submit a rating first.");
    }

    await ratingRepo.updateRatingByUserAndStore(userId, storeId, rating);

    return {
        userId,
        storeId: Number(storeId),
        rating
    };
};

const updatePassword = async (userId, currentPassword, newPassword) => {
    const user = await findUserById(userId);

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
    await updatePasswordById(userId, newHash);
};

module.exports = {
    getStores,
    getMyRatings,
    submitRating,
    updateRating,
    updatePassword
};