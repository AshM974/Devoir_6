const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const CatwaysSchema = new Schema(
  {
    catwayNumber: {
      type: Number,
      required: true,
      unique: true, 
      min: 1,
    },
    catwayType: {
      type: String,
      required: true,
      enum: ["short", "long"],
      trim: true,
    },
    catwayState: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 200,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Catways", CatwaysSchema);
