const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../util/wrapAsync");
const ExpressError = require("../util/ExpressError");
const { reviewSchema } = require("../schema");
const Review = require("../models/review");
const Listing = require("../models/listing");


const validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body) 
        if(error) {
            let errMsg = error.details.map((el) => el.message).join(", ");
            throw new ExpressError(400, errMsg);
        }else{
            next();
        }

}


//Delete review route
router.delete("/:reviewId", wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params; 
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } }); // Remove review ID from listing
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Successfully deleted the review!");
    res.redirect(`/listings/${id}`); // Redirect to the listing page after deleting the review
}))

// Reviews post route
router.post("/", validateReview, wrapAsync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    await newReview.save();
    listing.reviews.push(newReview._id); // <-- Fix here
    await listing.save();
    req.flash("success", "Successfully added a new review!");
    res.redirect(`/listings/${listing._id}`);
}));

module.exports = router;