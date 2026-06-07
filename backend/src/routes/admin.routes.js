const express = require("express");
const router = express.Router();

const { authenticate } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");
const { validate } = require("../middleware/validation.middleware");
const { createUserValidation, createStoreValidation } = require("../validators/admin.validator");
const ctrl = require("../controllers/admin.controller");

// All admin routes require auth + ADMIN role
router.use(authenticate, authorize("ADMIN"));

router.get("/dashboard", ctrl.getDashboard);

router.get("/users", ctrl.getUsers);
router.get("/users/:id", ctrl.getUserById);
router.post("/users", createUserValidation, validate, ctrl.createUser);
router.put("/users/:id", ctrl.updateUser);
router.delete("/users/:id", ctrl.deleteUser);

router.get("/stores", ctrl.getStores);
router.get("/stores/:id", ctrl.getStoreById);
router.post("/stores", createStoreValidation, validate, ctrl.createStore);
router.put("/stores/:id", ctrl.updateStore);
router.delete("/stores/:id", ctrl.deleteStore);

router.get("/ratings", ctrl.getRatings);

module.exports = router;