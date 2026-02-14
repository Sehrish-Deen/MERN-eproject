import express from "express";
import { getWorkoutsReport, getNutritionReport } from "../controllers/reportsController.mjs";

const router = express.Router();

//  Workouts Report
router.get("/reports/workouts", getWorkoutsReport);

//  Nutrition Report
router.get("/reports/nutrition", getNutritionReport);

export default router;


//GET   http://localhost:3000/api/v1/reports/workouts     Workouts Report
//GET   http://localhost:3000/api/v1/reports/nutrition    Nutrition Report
