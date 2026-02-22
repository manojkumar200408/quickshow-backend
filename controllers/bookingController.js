const Booking = require("../models/Booking");

exports.bookTicket = async (req, res) => {
  try {
    const booking = await Booking.create({
      userId: req.userId,          // 🔥 from token
      movieId: req.body.movieId,
      seats: req.body.seats,
      showTime: req.body.showTime,
      totalAmount: req.body.totalAmount
    });

    res.status(201).json({
      message: "Ticket booked successfully",
      booking
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET ALL BOOKINGS (for testing / admin)
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("userId", "name email")
      .populate("movieId", "title");

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET LOGGED-IN USER BOOKINGS
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.userId })
      .populate("movieId", "title language duration")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

