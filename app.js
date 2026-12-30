process.on("warning", (warning) => {
  if (warning.code === "DEP0044") {
    console.log("\n===== DEPRECATION TRACE =====");
    console.log(warning.stack);
  }
});

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate"); //ejs help to make multiple template/layout of same type
const ExpressError = require("./utils/expressError.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/ParadiseTranquil";

main()
  .then(() => {
    console.log("connected to DB!");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

//Cookies
const sessionOption = {
  secret: "mysecretforcookies",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

app.get("/", (req, res) => {
  res.send("root is working");
});

app.use(session(sessionOption));
app.use(flash());

//authenticate user login/signup
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
  res.locals.success = req.flash("success"); //success is  a variable
  res.locals.error = req.flash("error"); //error is a variable
  res.locals.currUser = req.user; //currUser is a variable
  next();
});

// app.get("/demouser", async (req, res) => {
//   try {
//     let fakeUser = new User({
//       email: "rhul@gmail.com",
//       username: "pankaj",
//     });

//     let registeredUser = await User.register(fakeUser, "helloworld");

//     res.send(registeredUser);
//   } catch (err) {
//     res.status(400).send(err.message);
//   }
// });

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

// app.get("/testListing", async(req, res) =>{
//     let sampleListing = new Listing({
//         title:"my new villa",
//         description : "By the beach",
//         price : 1200,
//         location:"Calangute, Goa",
//         country : "India"
//     })
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("successful testing");
// })

app.all("/{*splat}", (req, res, next) => {
  next(new ExpressError(404, "Page Not Found!"));
});

app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong!" } = err;
  res.status(statusCode).render("error.ejs", { message });
  //res.status(statusCode).send(message);
});

app.listen(8080, () => {
  console.log("server is running to port 8080");
});
