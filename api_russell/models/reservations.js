const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ReservationsSchema = new Schema(
  {
    catwayNumber: {
      type: Number,
      required: true,
      min: 1,
      
    },
    clientName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    boatName: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          return this.startDate && value && value > this.startDate;
        },
        message: "endDate must be after startDate",
      },
    },
  },
  { timestamps: true }
);

// pratique pour les listes par catway + tri dates
ReservationsSchema.index({ catwayNumber: 1, startDate: -1 });

module.exports = mongoose.model("Reservations", ReservationsSchema);
