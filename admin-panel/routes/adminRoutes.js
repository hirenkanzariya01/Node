const express = require("express");
const router = express.Router();

const Admin = require("../models/Admin.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/auth");

router.post("/register", async (req, resp) => {
  try {
    const {name, email, phone, password} = req.body;

    if (!name || !email || !phone || !password) {
      return resp.status(400).json({
        message: "All Field are require",
      });
    }

    const existingAdmin = await Admin.findOne({email});

    if (existingAdmin) {
      return resp.status(400).json({
        message: "Admin Already Exists",
      });
    }

    const hashedPass = await bcrypt.hash(password, 10);

    const new_admin = new Admin({
      name,
      email,
      phone,
      password: hashedPass,
    });
    await new_admin.save();

    resp.status(201).json({
      message: "Admin Registered Successfully",
    });
  } catch (error) {
    resp.status(500).json({
      message: error.message,
    });
  }
});

router.post("/login", async (req, resp) => {
  try {
    const {email, password} = req.body;
    const admin = await Admin.findOne({email});

    if (!admin) {
      return resp.status(404).json({
        message: "Invalid Email or Password",
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return resp.status(401).json({
        message: "Invalid Email or Password",
      });
    }
    const token = jwt.sign({id: admin._id}, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    resp.cookie("adminToken", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });
    resp.json({
      message: "Login Successfully",
      admin: {
        name: admin.name,
        email: admin.email,
        phone: admin.phone,
      },
    });
  } catch (error) {}
});

router.get("/dashbord", authMiddleware, async (req, resp) => {
  try {
    const admin = await Admin.findById(req.adminId).select("-password");

    if (!admin) {
      return resp.status(404).json({
        message: "Admin Not Found",
      });
    }

    resp.json({
      message: "Welcome To Admin Dashboard",
      admin,
    });
  } catch (error) {
    resp.status(500).json({
      message: error.message,
    });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie("adminToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  res.json({
    message: "Logout Successfully",
  });
});

router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const admin = await Admin.findById(req.adminId).select("-password");
    if (!admin) {
      return res.status(404).json({
        message: "Admin Not Found",
      });
    }

    res.status(200).json({
      message: "Profile Fetched Successfully",
      admin,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.put("/profile", authMiddleware, async (req, res) => {
  try {
    const {name, email, phone} = req.body;

    const admin = await Admin.findByIdAndUpdate(
      req.adminId,
      {
        name,
        email,
        phone,
      },
      {
        new: true,
      },
    ).select("-password");

    if (!admin) {
      return res.status(404).json({
        message: "Admin Not Found",
      });
    }

    res.status(200).json({
      message: "Profile Updated Successfully",
      admin,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


router.put("/change-password", authMiddleware, async (req, res) => {
  try {
    const {currentPassword, newPassword, confirmPassword} = req.body;
    const admin = await Admin.findById(req.adminId);

    if (!admin) {
      return res.status(404).json({
        message: "Admin Not Found",
      });
    }
    const isMatch = await bcrypt.compare(currentPassword, admin.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Wrong Current Password",
      });
    }
    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        message: "Password Does Not Match",
      });
    }

    admin.password = await bcrypt.hash(newPassword, 10);

    await admin.save();

    res.status(200).json({
      message: "Password Changed Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
module.exports = router;
