const mongoose=require("mongoose");
const Schema  =mongoose.Schema;

const listingSchema=new Schema({
  title:{
    type:String,
    required:true,
  },
  description:String,

 image: {
    filename: {
        type: String,
        default: "listingimage"
    },
    url: {
        type: String,
        default: "https://images.unsplash.com/photo-1789758691257-6979b2ca8919?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D"
    }
},
  price:Number,
  location:String,
  country:String,
});

const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;