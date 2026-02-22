const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const jwt = require("jsonwebtoken");

router.post("/", async (req, res) => {
  try {

    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "No token" });
    }

    const decoded = jwt.verify(token, "secretkey");

    const booking = new Booking({
      userId: decoded.id,   // 🔥 Correct user from token
      movieId: req.body.movieId,
      date: req.body.date,
      time: req.body.time,
      seats: req.body.seats,
      totalAmount: req.body.totalAmount
    });

    await booking.save();

    res.json({ message: "Booking successful" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
