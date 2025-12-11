const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing=require("../models/listing.js");
const ejsMate = require("ejs-mate");
const { reviewSchema } = require("../schema.js");
const Review=require("../models/review.js");
const {validateReview, isLoggedIn ,isReviewAuthor}  = require("../middleware.js");

const reviewController = require("../controllers/reviews.js")

//Review Route
//post route for review
router.post("/",isLoggedIn, validateReview,wrapAsync(reviewController.addReview));


//Delete Review Route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.deleteReview));

module.exports = router;