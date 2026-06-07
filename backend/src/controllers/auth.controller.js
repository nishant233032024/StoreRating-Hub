const {
    registerUser,
    loginUser
} = require("../services/auth.service");

const { successResponse, errorResponse } = require("../utils/response");

const register = async (req, res) => {
    try {
        const { name, email, password, address } = req.body;

        const newUser = await registerUser({
            name,
            email,
            password,
            address
        });

        return successResponse(res, 201, "Registration successful", newUser);
    } catch (err) {
        if (err.message === "Email already registered") {
            return errorResponse(res, 409, err.message);
        }

        return errorResponse(res, 500, "Something went wrong during registration");
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await loginUser({ email, password });

        return successResponse(res, 200, "Login successful", result);
    } catch (err) {
        if (err.message === "Invalid email or password") {
            return errorResponse(res, 401, err.message);
        }

        return errorResponse(res, 500, "Something went wrong during login");
    }
};

module.exports = {
    register,
    login
};