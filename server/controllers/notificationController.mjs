import { Notification } from "../models/notificationModel.mjs";

// ➕ Add Notification
export const addNotification = async (req, res) => {
  try {
    const notification = await Notification.create(req.body);
    res.status(201).send({ message: "Notification Added Successfully!", notification });
  } catch (error) {
    console.error(error);
    res.status(400).send({ errorMessage: error.message });
  }
};

// 📋 Get All Notifications
export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ date: -1 });
    res.send({ data: notifications });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: error.message });
  }
};
