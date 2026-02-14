import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    weight: { type: Number, required: true }, // in kg
    bodyMeasurements: {
      chest: Number,
      waist: Number,
      hips: Number,
      arms: Number,
      legs: Number
    },
    performanceMetrics: {
      benchPress: Number, // max kg
      squat: Number,
      deadlift: Number,
      runTime: Number // e.g., 5km in minutes
    },
    date: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export const Progress = mongoose.model("Progress", progressSchema);
