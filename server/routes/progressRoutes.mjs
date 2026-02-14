import express from "express";
import {
  addProgress,
  getProgress,
  updateProgress,
  deleteProgress
} from "../controllers/progressController.mjs";

const router = express.Router();

//  Add Progress
router.post("/addProgress", addProgress);

//  Get All Progress
router.get("/getProgress", getProgress);

//  Update Progress by ID
router.put("/updateProgress/:id", updateProgress);

//  Delete Progress by ID
router.delete("/deleteProgress/:id", deleteProgress);

export default router;


// POST   http://localhost:3000/api/v1/addProgress  
// GET http://localhost:3000/api/v1/getProgress
// PUT  http://localhost:3000/api/v1/updateProgress/<ID>
// DELETE  http://localhost:3000/api/v1/deleteProgress/<ID>


// {
//   "weight": 70,
//   "bodyMeasurements": {
//     "chest": 100,
//     "waist": 85,
//     "hips": 95,
//     "arms": 32,
//     "legs": 55
//   },
//   "performanceMetrics": {
//     "benchPress": 80,
//     "squat": 100,
//     "deadlift": 120,
//     "runTime": 25
//   },
//   "date": "2026-02-09"
// }



// update
// {
//   "weight": 73,
//   "performanceMetrics": {
//     "benchPress": 90,
//     "runTime": 23
//   }
// }
