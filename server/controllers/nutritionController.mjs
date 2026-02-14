import { Nutrition } from "../models/nutritionModel.mjs";

// ➕ Add Nutrition
export const addNutrition = async (req, res) => {
  try {
    const nutrition = await Nutrition.create(req.body);
    res.status(201).send({
      message: "Meal Logged Successfully!",
      nutrition,
    });
  } catch (error) {
    console.error(error);
    res.status(400).send({ errorMessage: error.message });
  }
};

// 📋 Get All Nutrition Entries (optionally filter by date)
export const getNutrition = async (req, res) => {
  try {
    const { date } = req.query; // optional date filter
    const filter = date ? { date: new Date(date) } : {};
    const entries = await Nutrition.find(filter).sort({ date: -1 });
    res.send({ data: entries });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: error.message });
  }
};

// ✏️ Update Nutrition Entry
export const updateNutrition = async (req, res) => {
  try {
    const updated = await Nutrition.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).send({ errorMessage: "Meal not found" });

    res.send({
      message: "Meal Updated Successfully!",
      nutrition: updated,
    });
  } catch (error) {
    console.error(error);
    res.status(400).send({ errorMessage: error.message });
  }
};

// ❌ Delete Nutrition Entry
export const deleteNutrition = async (req, res) => {
  try {
    const deleted = await Nutrition.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).send({ errorMessage: "Meal not found" });

    res.send({ message: "Meal Deleted Successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).send({ errorMessage: error.message });
  }
};
