const Listing=require("../models/listing.js");
const { listingSchema } = require("../schema.js");


module.exports.index = async(req,res)=>{
    const allListings = await Listing.find({});
    res.render("./listings/index.ejs",{allListings});
}

module.exports.renderNewForm = (req,res)=>{
    res.render("./listings/new.ejs");
}

module.exports.showListing = async(req,res)=>{
    let {id} = req.params;
    const listings = await Listing.findById(id).populate({path:"reviews",
        populate:{
            path:"author"
        },
    })
        .populate("owner");
    if(!listings){
        req.flash("error","Listing does not exist!");
        return res.redirect(`/listings`);
    }
    res.render("./listings/show.ejs",{listings});
}

module.exports.createListing =async (req,res)=>{
      let url = req.file.path;
      let filename = req.file.filename;
      const listing = new Listing(req.body.listing);
      listing.owner = req.user._id;
      listing.image = {url , filename};
      await listing.save();
      req.flash("success","New listing created!");
      res.redirect("/listings");
    
}

module.exports.editListing =async(req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing does not exist!");
        return res.redirect(`/listings`);
    }
    let originalUrl = listing.image.url;
    originalUrl = originalUrl.replace("/upload","/upload/w_250");
    res.render("./listings/edit.ejs",{listing , originalUrl});
}

module.exports.updateListing =async(req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});

    if(typeof req.file !== "undefined"){
       let url = req.file.path;
       let filename = req.file.filename; 
       listing.image = {url , filename};
       await listing.save();
    }
       req.flash("success","Listing updated!");
       res.redirect(`/listings/${id}`);  
}

module.exports.destroyListing =async(req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing deleted!");
    res.redirect("/listings");
}


