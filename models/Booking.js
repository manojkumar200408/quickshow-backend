const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: "Movie" },
  date: String,
  time: String,
  seats: [String],
  totalAmount: Number,
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
