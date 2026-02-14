import { Workout } from "../models/workoutModel.mjs";
import { Nutrition } from "../models/nutritionModel.mjs";
import { Progress } from "../models/progressModel.mjs";

// 📊 Get Dashboard Summary
export const getDashboardSummary = async (req, res) => {
  try {
    // 1️⃣ Workouts Summary
    const totalWorkouts = await Workout.countDocuments();
    const workoutsByCategory = await Workout.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);

    // 2️⃣ Nutrition Summary
    const totalMeals = await Nutrition.countDocuments();
    const caloriesByMealType = await Nutrition.aggregate([
      { $group: { _id: "$mealType", totalCalories: { $sum: "$calories" } } }
    ]);

    // 3️⃣ Progress Summary
    const latestProgress = await Progress.findOne().sort({ date: -1 });

    // Prepare chart-friendly response
    const summary = {
      workouts: {
        totalWorkouts,
        workoutsByCategory
      },
      nutrition: {
        totalMeals,
        caloriesByMealType
      },
      progress: {
        latestProgress
      }
    };

    res.send(summary);
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: error.message });
  }
};
