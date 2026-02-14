import express from "express";
import { updateSettings, getSettings } from "../controllers/settingsController.mjs";

const router = express.Router();

// ✏️ Update Settings
router.put("/settings", updateSettings);

// 📋 Get Current Settings
router.get("/settings", getSettings);

export default router;


//PUT  http://localhost:3000/api/v1/settings   Update Settings
//GET  http://localhost:3000/api/v1/settings    Get Current Settings




// {
//   "message": "Settings Updated Successfully!",
//   "settings": {
//     "_id": "6423c3f4b8c1234567890abc",
//     "notifications": true,
//     "units": "lbs",
//     "theme": "dark",
//     "createdAt": "2026-02-09T12:30:00.123Z",
//     "updatedAt": "2026-02-09T12:45:00.456Z",
//     "__v": 0
//   }
// }

