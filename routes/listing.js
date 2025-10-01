const express = require("express");
const router = express.Router();
const wrapAsync = require("../util/wrapAsync");
const ExpressError = require("../util/ExpressError");
const { listingSchema } = require("../schema");
const Listing = require("../models/listing");
const { isLoggedIn } = require("../middleware");




const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body) 
        if(error) {
            let errMsg = error.details.map(el => el.message).join(", ");
            throw new ExpressError(400, errMsg);
        }else{
            next();
        }

}

// Index route
router.get("/", async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
});

// New route
router.get("/new",isLoggedIn, (req, res) => {
    
    
    res.render("listings/new.ejs");
});

// Show Route
router.get("/:id", async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews").populate("owner");
    if(!listing){
        req.flash("error", "Listing you requested for does not exist!");
        res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs", { listing });
});

// Create route
router.post("/",validateListing, wrapAsync(async (req, res, next) => {
        let result = listingSchema.validate(req.body);
        console.log(result);
        const newListing = new Listing(req.body.listing);
        await newListing.save();
        req.flash("success", "Successfully created a new listing!");
        res.redirect("/listings");
    
}));

// Show Edit Form (GET)
router.get("/:id/edit",isLoggedIn, wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing });

}));

// Handle Update (PUT)
router.put("/:id",isLoggedIn, validateListing, wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findByIdAndUpdate(id, req.body.listing, { new: true, runValidators: true });
    req.flash("success", "Successfully updated the listing!");
    res.redirect(`/listings/${listing._id}`);
}));

// Delete route
router.delete("/:id",isLoggedIn, async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Successfully deleted the listing!");
    res.redirect("/listings");
});

module.exports = router;