import { Progress } from "../models/progressModel.mjs";

// ➕ Add Progress
export const addProgress = async (req, res) => {
  try {
    const progress = await Progress.create(req.body);
    res.status(201).send({ message: "Progress Added Successfully!", progress });
  } catch (error) {
    console.error(error);
    res.status(400).send({ errorMessage: error.message });
  }
};

// 📋 Get All Progress Entries
export const getProgress = async (req, res) => {
  try {
    const data = await Progress.find().sort({ date: -1 });
    res.send({ data });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: error.message });
  }
};

// ✏️ Update Progress by ID
export const updateProgress = async (req, res) => {
  try {
    const updated = await Progress.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).send({ errorMessage: "Progress not found" });
    res.send({ message: "Progress Updated Successfully!", progress: updated });
  } catch (error) {
    console.error(error);
    res.status(400).send({ errorMessage: error.message });
  }
};

// ❌ Delete Progress by ID
export const deleteProgress = async (req, res) => {
  try {
    const deleted = await Progress.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).send({ errorMessage: "Progress not found" });
    res.send({ message: "Progress Deleted Successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: error.message });
  }
};
