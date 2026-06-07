const { body } = require("express-validator");

const createUserValidation = [
    body("name").trim().notEmpty().isLength({ min: 20, max: 60 })
        .withMessage("Name must be 20–60 characters"),
    body("email").trim().isEmail().withMessage("Invalid email"),
    body("password")
        .isLength({ min: 8, max: 16 })
        .matches(/[A-Z]/).withMessage("Password needs uppercase")
        .matches(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)
        .withMessage("Password needs special character"),
    body("address").trim().notEmpty().isLength({ max: 400 }),
    body("role").isIn(["USER", "ADMIN", "STORE_OWNER"])
        .withMessage("Role must be USER, ADMIN, or STORE_OWNER")
];

const createStoreValidation = [
    body("name").trim().notEmpty().isLength({ min: 20, max: 60 })
        .withMessage("Store name must be 20–60 characters"),
    body("email").trim().isEmail().withMessage("Invalid email"),
    body("address").trim().notEmpty().isLength({ max: 400 }),
    body("ownerId").notEmpty().withMessage("Owner ID is required")
];

module.exports = { createUserValidation, createStoreValidation };