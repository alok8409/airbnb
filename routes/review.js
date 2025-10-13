const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../util/wrapAsync");
const Review = require("../models/review");
const Listing = require("../models/listing");
const { validateReview,isLoggedIn,isReviewAuther } = require("../middleware");
const reviewsController = require("../controllers/reviews");

// Reviews post route
router.post("/", validateReview,isLoggedIn, wrapAsync(reviewsController.createReview));

//Delete review route
router.delete("/:reviewId",isLoggedIn,isReviewAuther, wrapAsync(reviewsController.deleteReview));

module.exports = router;