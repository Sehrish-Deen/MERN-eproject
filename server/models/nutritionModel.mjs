import mongoose from "mongoose";

const nutritionSchema = new mongoose.Schema(
  {
    mealType: {
      type: String,
      enum: ["Breakfast", "Lunch", "Dinner", "Snack"],
      required: true,
    },
    foodName: {
      type: String,
      required: true,
    },
    quantity: String, // e.g., "1 bowl", "200g"
    calories: {
      type: Number,
      default: 0,
    },
    protein: {
      type: Number,
      default: 0,
    },
    carbs: {
      type: Number,
      default: 0,
    },
    fats: {
      type: Number,
      default: 0,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export const Nutrition = mongoose.model("Nutrition", nutritionSchema);
