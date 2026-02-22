import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: String,
  year: String,
  language: String,
  duration: String,
  rating: String,
  image: String,
  description: String
});

const Movie = mongoose.model("Movie", movieSchema);

export default Movie;