import express from "express";
import { getDashboardSummary } from "../controllers/dashboardController.mjs";

const router = express.Router();

// 📊 Dashboard Summary
router.get("/dashboard/summary", getDashboardSummary);

export default router;


//GET http://localhost:3000/api/v1/dashboard/summary

