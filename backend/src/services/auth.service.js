const bcrypt = require("bcryptjs");

const {
    findUserByEmail,
    createUser
} = require("../repositories/user.repository");

const { generateToken } = require("../utils/jwt");

const registerUser = async ({
    name,
    email,
    password,
    address
}) => {

    const existingUser = await findUserByEmail(email);

    if (existingUser) {
        throw new Error("Email already registered");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const userId = await createUser({
        name,
        email,
        passwordHash,
        address,
        role: "USER"
    });

    return {
        id: userId,
        name,
        email,
        address,
        role: "USER"
    };
};

const loginUser = async ({
    email,
    password
}) => {

    const user = await findUserByEmail(email);

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const passwordMatched = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!passwordMatched) {
        throw new Error("Invalid email or password");
    }

    const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role
    });

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    };
};

module.exports = {
    registerUser,
    loginUser
};