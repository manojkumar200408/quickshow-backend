const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const Movie = require("../models/Movie");
const Booking = require("../models/Booking");

// ADD MOVIE (ADMIN)
router.post("/add-movie", adminOnly, async (req, res) => {
  const movie = await Movie.create(req.body);
  res.json(movie);
});

// GET ALL MOVIES
router.get("/movies", protect, adminOnly, async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
});

// GET ALL BOOKINGS
router.get("/bookings", protect, adminOnly, async (req, res) => {
  const bookings = await Booking.find()
    .populate("userId", "name email")
    .populate("movieId", "title");
  res.json(bookings);
});

router.put("/update-movie/:id", async (req, res) => {
  const movie = await Movie.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(movie);
});

module.exports = router;

