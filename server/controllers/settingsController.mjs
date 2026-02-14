import { Settings } from "../models/settingsModel.mjs";

// ✏️ Update Settings
export const updateSettings = async (req, res) => {
  try {
    // Check if settings document exists
    let settings = await Settings.findOne();
    if (!settings) {
      // Create new if none exists
      settings = await Settings.create(req.body);
    } else {
      // Update existing settings
      settings = await Settings.findByIdAndUpdate(settings._id, req.body, { new: true });
    }

    res.send({ message: "Settings Updated Successfully!", settings });
  } catch (error) {
    console.error(error);
    res.status(400).send({ errorMessage: error.message });
  }
};

// 📋 Get Settings
export const getSettings = async (req, res) => {
  try {
    const settings = await Settings.findOne();
    res.send({ settings });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: error.message });
  }
};
