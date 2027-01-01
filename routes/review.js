const express = require("express");
const router = express.Router({mergeParams : true}); //creating router object -->mergeParams : true is from parent to child

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/expressError.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const {validateReview, isLoggedIn} = require("../middleware.js");



// const validateReview = (req, res, next) => {
//   let { error } = reviewSchema.validate(req.body);
//   if (error) {
//     let errMsg = error.details.map((el) => el.message).join(",");
//     throw new ExpressError(400, errMsg);
//   } else {
//     next();
//   }
// };


// Post Review Route
router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(async (req, res) => {
    console.log(req.params.id);
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
    console.log(newReview);
    listing.reviews.push(newReview);

    //save in DB
    await newReview.save();
    await listing.save();
    req.flash("success", "New Review Created!")
    res.redirect(`/listings/${listing._id}`);
  }),
);

//Delete Review Route

router.delete(
  "/:reviewId",
  wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;
    let data = await Listing.findByIdAndUpdate(id, {
      $pull: { reviews: reviewId },
    });
    let result = await Review.findByIdAndDelete(reviewId);
    console.log(result);
    req.flash("success", "Review Deleted!")
    res.redirect(`/listings/${id}`);
  }),
);

module.exports = router;