const bcrypt = require("bcryptjs");
const adminRepo = require("../repositories/admin.repository");
const { findUserByEmail } = require("../repositories/user.repository");

const getDashboardStats = async () => {
    const stats = await adminRepo.getDashboardStats();
    return {
        totalUsers: parseInt(stats.totalUsers, 10) || 0,
        totalStores: parseInt(stats.totalStores, 10) || 0,
        totalRatings: parseInt(stats.totalRatings, 10) || 0
    };
};

const getAllUsers = async (filters) => {
    const users = await adminRepo.getAllUsers(filters);
    return users;
};

const getUserById = async (id) => {
    const user = await adminRepo.getUserByIdWithRating(id);
    if (!user) return null;
    return {
        ...user,
        storeOwnerRating: user.storeOwnerRating !== undefined && user.storeOwnerRating !== null
            ? parseFloat(user.storeOwnerRating)
            : user.storeOwnerRating
    };
};

const createUser = async ({ name, email, password, address, role }) => {
    const existing = await findUserByEmail(email);
    if (existing) throw new Error("Email already registered");
    const passwordHash = await bcrypt.hash(password, 10);
    const id = await adminRepo.createUserByAdmin({
        name,
        email,
        passwordHash,
        address,
        role
    });
    return { id, name, email, address, role };
};

const updateUser = async (id, fields) => {
    if (fields.password) {
        fields.passwordHash = await bcrypt.hash(fields.password, 10);
        delete fields.password;
    }
    await adminRepo.updateUser(id, fields);
};

const deleteUser = (id) => adminRepo.deleteUser(id);

const getAllStores = async (filters) => {
    const stores = await adminRepo.getAllStores(filters);
    return stores.map((store) => ({
        ...store,
        overallRating: store.overallRating !== undefined && store.overallRating !== null
            ? parseFloat(store.overallRating)
            : store.overallRating
    }));
};

const getStoreById = async (id) => {
    const store = await adminRepo.getStoreById(id);
    if (!store) return null;
    return {
        ...store,
        overallRating: store.overallRating !== undefined && store.overallRating !== null
            ? parseFloat(store.overallRating)
            : store.overallRating
    };
};

const createStore = (data) => adminRepo.createStore(data);
const updateStore = (id, fields) => adminRepo.updateStore(id, fields);
const deleteStore = (id) => adminRepo.deleteStore(id);

const getAllRatings = async () => {
    const ratings = await adminRepo.getAllRatings();
    return ratings.map((rating) => ({
        ...rating,
        rating: rating.rating !== undefined && rating.rating !== null
            ? parseInt(rating.rating, 10)
            : rating.rating
    }));
};

module.exports = {
    getDashboardStats,
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getAllStores,
    getStoreById,
    createStore,
    updateStore,
    deleteStore,
    getAllRatings
};