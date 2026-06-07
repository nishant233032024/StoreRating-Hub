const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");
const { validate } = require("../middleware/validation.middleware");
const { updatePasswordValidation } = require("../validators/owner.validator");
const ctrl = require("../controllers/owner.controller");

router.use(authenticate, authorize("STORE_OWNER"));

router.get("/dashboard", ctrl.getDashboard);
router.patch("/password", updatePasswordValidation, validate, ctrl.updatePassword);

module.exports = router;