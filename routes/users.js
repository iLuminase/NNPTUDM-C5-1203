var express = require("express");
var router = express.Router();
const User = require("../schemas/users");
// Lay tat ca cac users(Khonog lay user bi xoa)
router.get("/", async (req, res) => {
  try {
    const users = await User.find({ isDeleted: false }).populate("role");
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

// Get- lay user theo id
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findOne({
      _id: req.params.id,
      isDeleted: false,
    }).populate("role");
    if (!user || user.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Khong tim thay nguoi dung",
      });
    }
    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
// POST - Tạo user mới (Create)
router.post("/", async (req, res) => {
  try {
    const { username, password, email, role, fullName, avatarUrl } = req.body;

    const newUser = new User({
      username,
      password,
      email,
      role,
      fullName,
      avatarUrl,
    });

    const savedUser = await newUser.save();
    res.status(201).json({
      success: true,
      data: savedUser,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// POST - Enable user (status = true)
router.post("/enable", async (req, res) => {
  try {
    const { email, username } = req.body;

    const user = await User.findOneAndUpdate(
      { email, username, isDeleted: false },
      { status: true },
      { new: true },
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User enabled successfully",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// POST - Disable user (status = false)
router.post("/disable", async (req, res) => {
  try {
    const { email, username } = req.body;

    const user = await User.findOneAndUpdate(
      { email, username, isDeleted: false },
      { status: false },
      { new: true },
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User disabled successfully",
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
