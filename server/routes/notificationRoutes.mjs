import express from "express";
import { addNotification, getNotifications } from "../controllers/notificationController.mjs";

const router = express.Router();

//  Add Notification
router.post("/addnotifications", addNotification);

//  Get All Notifications
router.get("/getnotifications", getNotifications);

export default router;


//POST http://localhost:3000/api/v1/addnotifications    Add Notification
//GET http://localhost:3000/api/v1/getnotifications     Get All Notifications





//  {
//   "type": "goal achieved",
//   "message": "Congratulations! You reached your weekly cardio goal.",
//   "read": false
// }
