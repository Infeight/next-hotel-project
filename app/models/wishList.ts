import mongoose from "mongoose";

const wishListSchema = new mongoose.Schema({
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        hotelId: {
          type: String,
          required: true,
        },
        hotelName: {
          type: String,
          required: true,
        },    
        hotelImage: {
          type: String,
        },
    
        hotelLocation: { type: String },
        hotelRating: { type: String },
        price: { type: Number },

      },
      { timestamps: true },
)

const Wishlist =
  mongoose.models.Wishlist || mongoose.model("Wishlist", wishListSchema);

export default Wishlist;