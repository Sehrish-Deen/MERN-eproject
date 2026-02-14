import { Workout } from "../models/workoutModel.mjs";
import { Nutrition } from "../models/nutritionModel.mjs";

// 📊 Workouts Analytics
export const getWorkoutAnalytics = async (req, res) => {
  try {
    // Total workouts by category
    const workoutsByCategory = await Workout.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);

    // Workouts per day for last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

    const dailyWorkouts = await Workout.aggregate([
      { $match: { date: { $gte: sevenDaysAgo } } },
      { $group: { 
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
          count: { $sum: 1 }
      }},
      { $sort: { _id: 1 } }
    ]);

    res.send({ workoutsByCategory, dailyWorkouts });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: error.message });
  }
};

// 📊 Nutrition Analytics
export const getNutritionAnalytics = async (req, res) => {
  try {
    // Total calories per meal type
    const caloriesByMealType = await Nutrition.aggregate([
      { $group: { _id: "$mealType", totalCalories: { $sum: "$calories" } } }
    ]);

    // Calories per day for last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

    const dailyCalories = await Nutrition.aggregate([
      { $match: { date: { $gte: sevenDaysAgo } } },
      { $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
          totalCalories: { $sum: "$calories" }
      }},
      { $sort: { _id: 1 } }
    ]);

    res.send({ caloriesByMealType, dailyCalories });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: error.message });
  }
};
