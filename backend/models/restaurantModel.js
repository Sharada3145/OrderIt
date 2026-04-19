import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    name: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      required: true
    },
    comment: {
      type: String,
      required: true
    }
  },
  { _id: false }
);

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter restaurant name"],
      trim: true
    },
    isVeg: {
      type: Boolean,
      default: false
    },
    address: {
      type: String,
      required: [true, "Please provide restaurant address"]
    },
    phoneNumber: {
      type: String,
      required: [true, "Please provide restaurant phone number"],
      trim: true,
      validate: {
        validator(value) {
          return /^\+?[0-9()\-\s]{7,20}$/.test(value);
        },
        message: "Please provide a valid phone number"
      }
    },
    ratings: {
      type: Number,
      default: 0
    },
    numOfReviews: {
      type: Number,
      default: 0
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
        required: true,
        default: "Point"
      },
      coordinates: {
        type: [Number],
        required: true
      }
    },
    reviews: [reviewSchema],
    images: [
      {
        public_id: { type: String, required: true },
        url: { type: String, required: true }
      }
    ]
  },
  { timestamps: true }
);

restaurantSchema.index({ location: "2dsphere" });
restaurantSchema.index({ address: "text" });

const Restaurant = mongoose.model("Restaurant", restaurantSchema);

export default Restaurant;
