import { Workout } from "../models/workoutModel.mjs";
import { Nutrition } from "../models/nutritionModel.mjs";

// 📄 Workouts Report
export const getWorkoutsReport = async (req, res) => {
  try {
    const workouts = await Workout.find().sort({ date: -1 });

    // Map data to export-friendly structure
    const report = workouts.map(w => ({
      name: w.name,
      category: w.category,
      duration: w.duration,
      caloriesBurned: w.caloriesBurned,
      tags: w.tags.join(", "),
      notes: w.notes || "",
      exercises: w.exercises.map(e => `${e.name} (${e.sets}x${e.reps} @${e.weight}kg)`).join("; "),
      date: w.date.toISOString().split("T")[0]
    }));

    res.send({ data: report });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: error.message });
  }
};

// 📄 Nutrition Report
export const getNutritionReport = async (req, res) => {
  try {
    const meals = await Nutrition.find().sort({ date: -1 });

    // Map data to export-friendly structure
    const report = meals.map(m => ({
      mealType: m.mealType,
      foodName: m.foodName,
      quantity: m.quantity,
      calories: m.calories,
      protein: m.protein,
      carbs: m.carbs,
      fats: m.fats,
      date: m.date.toISOString().split("T")[0]
    }));

    res.send({ data: report });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: error.message });
  }
};
