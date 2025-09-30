const express = require("express");
const {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
  deactivateUser,
  activateUser,
} = require("../controllers/userController");
const { protect, authorize } = require("../middleware/auth");
const { validateProfileUpdate } = require("../middleware/validation");

const router = express.Router();

// All routes are protected and require admin role
router.use(protect);
router.use(authorize("admin"));

router.route("/").get(getUsers).post(createUser);

router
  .route("/:id")
  .get(getUser)
  .put(validateProfileUpdate, updateUser)
  .delete(deleteUser);

router.put("/:id/deactivate", deactivateUser);
router.put("/:id/activate", activateUser);

module.exports = router;
