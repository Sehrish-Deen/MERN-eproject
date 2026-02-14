import { Workout } from "../models/workoutModel.mjs";


// ➕ Add Workout
export const addWorkout = async (req, res) => {
  try {
    await Workout.create(req.body);

    res.send({
      message: "Workout Added Successfully!"
    });
  } catch (e) {
    console.log(e);
    res.send({ errorMessage: e.message });
  }
};



// 📋 Get All Workouts
export const getWorkout = async (req, res) => {
  try {
    const { date } = req.query;
    let filter = {};

    if (date) {
      const start = new Date(date);
      start.setHours(0,0,0,0);

      const end = new Date(date);
      end.setHours(23,59,59,999);

      filter.date = { $gte: start, $lte: end };
    }

    const data = await Workout.find(filter).sort({ date: -1 });
    res.send({ data });
  } catch (error) {
    res.status(500).send({ errorMessage: error.message });
  }
};




// ❌ Delete Workout
export const deleteWorkout = async (req, res) => {
  try {
    await Workout.findByIdAndDelete(req.params.id);

    res.send({
      message: "Workout Deleted Successfully!"
    });
  } catch (error) {
    console.log(error);
    res.send({ errorMessage: error.message });
  }
};



// ✏️ Update Workout
export const updateWorkout = async (req, res) => {
  try {
    const updated = await Workout.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.send({
      message: "Workout Updated Successfully!",
      updatedWorkout: updated
    });
  } catch (error) {
    console.log(error);
    res.send({ errorMessage: error.message });
  }
};



// 🔍 Search Workout (name + tags)
export const searchWorkout = async (req, res) => {
  try {
    const { query } = req.params;

    const data = await Workout.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { tags: { $regex: query, $options: "i" } }
      ]
    });

    res.send({ data });
  } catch (error) {
    console.log(error);
    res.send({ errorMessage: error.message });
  }
};
