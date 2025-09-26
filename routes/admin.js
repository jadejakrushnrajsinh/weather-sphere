const express = require("express");
const Search = require("../models/Search");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// Middleware to check if user is admin
const adminAuth = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
};

// Get admin dashboard stats
router.get("/stats", auth, adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalSearches = await Search.countDocuments();
    const activeUsers = await User.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    });
    const uniqueCities = await Search.distinct("city").then(
      (cities) => cities.length
    );

    res.json({
      totalUsers,
      totalSearches,
      activeUsers,
      uniqueCities,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Server error" });
  }
});

// Get recent searches
router.get("/recent-searches", auth, adminAuth, async (req, res) => {
  try {
    const recentSearches = await Search.find()
      .populate("user", "username")
      .sort({ timestamp: -1 })
      .limit(10);

    res.json(recentSearches);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Server error" });
  }
});

// Log a search
router.post("/log-search", auth, async (req, res) => {
  try {
    const { city } = req.body;

    const search = new Search({
      city,
      user: req.user.id,
      ipAddress: req.ip,
      userAgent: req.get("User-Agent"),
    });

    await search.save();
    res.json({ message: "Search logged successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
