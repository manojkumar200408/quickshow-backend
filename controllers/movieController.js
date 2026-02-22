import Movie from "../models/Movie.js";

export const addMovie = async (req, res) => {
  try {
    const { title, description, image, rating, year, duration } = req.body;

    const newMovie = new Movie({
      title,
      description,
      image,
      rating,
      year,
      duration
    });

    const savedMovie = await newMovie.save();
    res.status(201).json(savedMovie);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* GET ALL MOVIES */
// import Movie from "../../models/Movie.js";

export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};