import axios from "axios";

const API_BASE = "http://localhost:3000/api/v1";

export type Exercise = {
  name: string;
  sets: number;
  reps: number;
  weight: number;
};

export type Workout = {
  _id?: string;
  name: string;
  category: "Strength" | "Cardio";
  duration: number;
  caloriesBurned: number;
  date: string;
  tags: string[];
  notes?: string;
  exercises: Exercise[];
};

export const getWorkouts = async (): Promise<Workout[]> => {
  const res = await axios.get(`${API_BASE}/workout`);
  return res.data.data;
};

export const addWorkout = async (workout: Workout) => {
  const res = await axios.post(`${API_BASE}/addWorkout`, workout);
  return res.data;
};

export const deleteWorkout = async (id: string) => {
  const res = await axios.delete(`${API_BASE}/deleteWorkout/${id}`);
  return res.data;
};

export const updateWorkout = async (id: string, workout: Workout) => {
  const res = await axios.put(`${API_BASE}/updateWorkout/${id}`, workout);
  return res.data;
};

export const searchWorkout = async (query: string): Promise<Workout[]> => {
  if (!query) return getWorkouts();
  const res = await axios.get(`${API_BASE}/workoutSearch/${query}`);
  return res.data.data;
};
