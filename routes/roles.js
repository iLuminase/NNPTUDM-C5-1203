var express = require("express");
var router = express.Router();
const { Role } = require("../schemas/role");
const User = require("../schemas/users");

// GET - Lấy tất cả roles
router.get("/", async (req, res) => {
  try {
    const roles = await Role.find();
    res.json({
      success: true,
      data: roles,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// GET - Lấy role theo ID
router.get("/:id", async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);
    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found",
      });
    }
    res.json({
      success: true,
      data: role,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// POST - Tạo role mới (Create)
router.post("/", async (req, res) => {
  try {
    const { name, description } = req.body;

    const newRole = new Role({
      name,
      description,
    });

    const savedRole = await newRole.save();
    res.status(201).json({
      success: true,
      data: savedRole,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// GET - Lấy tất cả users theo role ID
router.get("/:id/users", async (req, res) => {
  try {
    const users = await User.find({
      role: req.params.id,
      isDeleted: false,
    }).populate("role");

    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
