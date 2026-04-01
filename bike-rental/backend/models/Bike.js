import mongoose from "mongoose";

const bikeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["Cruiser", "Sports", "Scooter", "Commuter"],
      required: true
    },
    price: { type: Number, required: true },
    available: { type: Boolean, default: true },
    img: { type: String, default: "🏍️" },
    rating: { type: Number, default: 4.5 },
    cc: { type: Number, required: true }
  },
  { timestamps: true }
);

const Bike = mongoose.model("Bike", bikeSchema);
export default Bike;