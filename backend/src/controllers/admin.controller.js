const adminService = require("../services/admin.service");
const { successResponse, errorResponse } = require("../utils/response");

// GET /api/admin/dashboard
const getDashboard = async (req, res) => {
    try {
        const stats = await adminService.getDashboardStats();
        return successResponse(res, 200, "Dashboard stats", stats);
    } catch (err) {
        return errorResponse(res, 500, "Failed to fetch dashboard stats");
    }
};

// GET /api/admin/users?name=&email=&address=&role=&sortBy=&order=
const getUsers = async (req, res) => {
    try {
        const users = await adminService.getAllUsers(req.query);
        return successResponse(res, 200, "Users fetched", users);
    } catch (err) {
        return errorResponse(res, 500, "Failed to fetch users");
    }
};

// GET /api/admin/users/:id
const getUserById = async (req, res) => {
    try {
        const user = await adminService.getUserById(req.params.id);

        if (!user) {
            return errorResponse(res, 404, "User not found");
        }

        return successResponse(res, 200, "User fetched", user);
    } catch (err) {
        return errorResponse(res, 500, "Failed to fetch user");
    }
};

// POST /api/admin/users
const createUser = async (req, res) => {
    try {
        const user = await adminService.createUser(req.body);
        return successResponse(res, 201, "User created", user);
    } catch (err) {
        if (err.message === "Email already registered") {
            return errorResponse(res, 409, err.message);
        }

        if (err.message === "Invalid role") {
            return errorResponse(res, 400, err.message);
        }

        return errorResponse(res, 500, "Failed to create user");
    }
};

// PUT /api/admin/users/:id
const updateUser = async (req, res) => {
    try {
        await adminService.updateUser(req.params.id, req.body);
        return successResponse(res, 200, "User updated");
    } catch (err) {
        if (err.message === "User not found") {
            return errorResponse(res, 404, err.message);
        }

        if (err.message === "Email already registered") {
            return errorResponse(res, 409, err.message);
        }

        if (err.message === "Invalid role") {
            return errorResponse(res, 400, err.message);
        }

        return errorResponse(res, 500, "Failed to update user");
    }
};

// DELETE /api/admin/users/:id
const deleteUser = async (req, res) => {
    try {
        await adminService.deleteUser(req.params.id);
        return successResponse(res, 200, "User deleted");
    } catch (err) {
        if (err.message === "User not found") {
            return errorResponse(res, 404, err.message);
        }

        return errorResponse(res, 500, "Failed to delete user");
    }
};

// GET /api/admin/stores
const getStores = async (req, res) => {
    try {
        const stores = await adminService.getAllStores(req.query);
        return successResponse(res, 200, "Stores fetched", stores);
    } catch (err) {
        return errorResponse(res, 500, "Failed to fetch stores");
    }
};

// GET /api/admin/stores/:id
const getStoreById = async (req, res) => {
    try {
        const store = await adminService.getStoreById(req.params.id);

        if (!store) {
            return errorResponse(res, 404, "Store not found");
        }

        return successResponse(res, 200, "Store fetched", store);
    } catch (err) {
        return errorResponse(res, 500, "Failed to fetch store");
    }
};

// POST /api/admin/stores
const createStore = async (req, res) => {
    try {
        const store = await adminService.createStore(req.body);
        return successResponse(res, 201, "Store created", store);
    } catch (err) {
        if (err.message === "Store owner not found") {
            return errorResponse(res, 404, err.message);
        }

        if (err.message === "Assigned owner must have STORE_OWNER role") {
            return errorResponse(res, 400, err.message);
        }

        return errorResponse(res, 500, "Failed to create store");
    }
};

// PUT /api/admin/stores/:id
const updateStore = async (req, res) => {
    try {
        await adminService.updateStore(req.params.id, req.body);
        return successResponse(res, 200, "Store updated");
    } catch (err) {
        if (err.message === "Store not found") {
            return errorResponse(res, 404, err.message);
        }

        if (err.message === "Store owner not found") {
            return errorResponse(res, 404, err.message);
        }

        if (err.message === "Assigned owner must have STORE_OWNER role") {
            return errorResponse(res, 400, err.message);
        }

        return errorResponse(res, 500, "Failed to update store");
    }
};

// DELETE /api/admin/stores/:id
const deleteStore = async (req, res) => {
    try {
        await adminService.deleteStore(req.params.id);
        return successResponse(res, 200, "Store deleted");
    } catch (err) {
        if (err.message === "Store not found") {
            return errorResponse(res, 404, err.message);
        }

        return errorResponse(res, 500, "Failed to delete store");
    }
};

// GET /api/admin/ratings
const getRatings = async (req, res) => {
    try {
        const ratings = await adminService.getAllRatings();
        return successResponse(res, 200, "Ratings fetched", ratings);
    } catch (err) {
        return errorResponse(res, 500, "Failed to fetch ratings");
    }
};

module.exports = {
    getDashboard,
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getStores,
    getStoreById,
    createStore,
    updateStore,
    deleteStore,
    getRatings
};