const { body, param } = require("express-validator");

const submitRatingValidation = [
    body("storeId")
        .notEmpty()
        .withMessage("Store ID is required")
        .isInt({ gt: 0 })
        .withMessage("Store ID must be a positive integer"),

    body("rating")
        .notEmpty()
        .withMessage("Rating is required")
        .isInt({ min: 1, max: 5 })
        .withMessage("Rating must be an integer between 1 and 5")
];

const updateRatingValidation = [
    param("storeId")
        .notEmpty()
        .withMessage("Store ID is required")
        .isInt({ gt: 0 })
        .withMessage("Store ID must be a positive integer"),

    body("rating")
        .notEmpty()
        .withMessage("Rating is required")
        .isInt({ min: 1, max: 5 })
        .withMessage("Rating must be an integer between 1 and 5")
];

const updatePasswordValidation = [
    body("currentPassword")
        .notEmpty()
        .withMessage("Current password is required"),

    body("newPassword")
        .notEmpty()
        .withMessage("New password is required")
        .isLength({ min: 8, max: 16 })
        .withMessage("New password must be between 8 and 16 characters")
        .matches(/[A-Z]/)
        .withMessage("New password must contain at least one uppercase letter")
        .matches(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)
        .withMessage("New password must contain at least one special character")
];

module.exports = {
    submitRatingValidation,
    updateRatingValidation,
    updatePasswordValidation
};