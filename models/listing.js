const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    type: String,
    default:
      "https://media.cntraveller.com/photos/6436b0feac29e1860d9f6f8b/16:9/w_1920%2Cc_limit/Rancho%2520Pescadero_Centro%2520Bar%2520Drone%2520View-kenny-viese.jpg",
    set: (v) =>
      v === ""
        ? "https://media.cntraveller.com/photos/6436b0feac29e1860d9f6f8b/16:9/w_1920%2Cc_limit/Rancho%2520Pescadero_Centro%2520Bar%2520Drone%2520View-kenny-viese.jpg"
        : v,
  },

  price: Number,
  location: String,
  country: String,
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  owner: {
    type : Schema.Types.ObjectId,
    ref : "User"
  }
});


listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
