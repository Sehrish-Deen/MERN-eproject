import express from "express";
import { getWorkoutAnalytics, getNutritionAnalytics } from "../controllers/analyticsController.mjs";

const router = express.Router();

// 📊 Workouts Analytics
router.get("/analytics/workouts", getWorkoutAnalytics);

// 📊 Nutrition Analytics
router.get("/analytics/nutrition", getNutritionAnalytics);

export default router;

//GET   http://localhost:3000/api/v1/analytics/workouts   Workouts Analytics
//GET   http://localhost:3000/api/v1/analytics/nutrition  Nutrition Analytics
