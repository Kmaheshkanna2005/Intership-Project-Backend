const mongoose = require("mongoose");
const {toJSON} = require('./plugins');

const artistProfileSchema = new mongoose.Schema(
  {
    artist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unqiue: true,
    },
    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female", "Other"],
    },
    fullAddress: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    documents: {
      aadharCard: { type: String, required: true },
      panCard: { type: String, required: true },
      certification: { type: String, required: true },
    },
    courseInfo: {
      courseName: { type: String, required: true, trim: true },
      institution: { type: String, required: true, trim: true },
      yearCompleted: { type: Number, required: true },
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    metrics: {
      totalEarnings: { type: Number, default: 0 },
      averageRating: { type: Number, default: 3.5, min: 1, max: 5 },
    },
  },
  {
    timestamps: true,
  },
);

artistProfileSchema.plugin(toJSON);

const ArtistProfile = mongoose.model("ArtistProfile", artistProfileSchema);

module.exports = ArtistProfile;
