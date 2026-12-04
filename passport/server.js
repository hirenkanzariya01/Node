const express = require("express");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const session = require("express-session");
const bcrypt = require("bcrypt");

const app = express();

app.use(express.json());

const users = [
  {
    id: 1,
    email: "test@gmail.com",
    password: bcrypt.hashSync("123456", 10),
  },
];

// Configure Session
app.use(
  session({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60,
    },
  }),
);

// Initialize Passport
app.use(passport.initialize());

// Connect Session to Passport
app.use(passport.session());

passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
      passwordField: "password",
    },

    (email, password, done) => {
      const foundUser = users.find(u => u.email === email);

      if (!foundUser) {
        return done(null, false, {
          message: "User not found",
        });
      }

      const isMatch = bcrypt.compareSync(password, foundUser.password);

      if (!isMatch) {
        return done(null, false, {
          message: "Password not match",
        });
      }

      return done(null, foundUser);
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  const foundUser = users.find(u => u.id === id);

  done(null, foundUser || false);
});

app.post("/register", (req, res) => {
  const {email, password} = req.body;

  const existingUser = users.find(u => u.email === email);

  if (existingUser) {
    return res.status(400).json({
      message: "User Already Exist",
    });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  const newUser = {
    id: users.length + 1,
    email,
    password: hashedPassword,
  };

  users.push(newUser);

  res.json({
    message: "Registration successfully",
  });
});

app.post("/login", passport.authenticate("local"), (req, res) => {
  res.json({
    message: "Login Successfully",
    user: {
      id: req.user.id,
      email: req.user.email,
    },
  });
});

function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }

  res.status(401).json({
    message: "Please login first",
  });
}

app.get("/dashboard", isAuthenticated, (req, res) => {
  res.json({
    message: "Welcome to dashboard",
    user: req.user.email,
  });
});

app.post("/logout", (req, res, next) => {
  req.logout(err => {
    if (err) {
      return next(err);
    }

    req.session.destroy(err => {
      if (err) {
        return next(err);
      }

      res.clearCookie("connect.sid");

      res.json({
        message: "Logout successfully",
      });
    });
  });
});

app.listen(5000, () => {
  console.log("Server running on port number 5000");
});
