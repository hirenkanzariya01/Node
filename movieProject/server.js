const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const conn = require("./config/db.js");
const Movie = require("./models/Movie");
const logger = require("./middleware/logger");

const app = express();

app.use(express.json());
app.use(logger);

app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG and WEBP images allowed"));
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
});


app.get("/", (req, res) => {
  res.send("Movie Backend API Running");
});

app.post("/movies", upload.single("image"), async (req, res) => {
  try {
    const {name, category, year} = req.body;

    if (!name || !category || !year || !req.file) {
      if (req.file) {
        fs.unlinkSync(req.file.path);
      }

      return res.status(400).json({
        message: "Please enter all details and select an image",
      });
    }

    const movie = new Movie({
      name,
      category,
      year,
      image: req.file.filename,
    });

    await movie.save();

    res.status(201).json({
      message: "Movie Added Successfully",
      movie,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

app.get("/movies", async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


app.get("/movies/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: "Movie Not Found",
      });
    }
    res.json(movie);
  } catch (error) {
    res.status(400).json({
      message: "Invalid Movie ID",
    });
  }
});

app.delete("/movies/:id", async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: "Movie Not Found",
      });
    }

    const imagePath = path.join(__dirname, "uploads", movie.image);

    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    res.json({
      message: "Movie Deleted Successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid Movie ID",
    });
  }
});

app.use((err, req, res, next) => {
  res.status(400).json({
    message: err.message,
  });
});

conn();
app.listen(5000, () => {
  console.log(`Server running on port 5000`);
});
