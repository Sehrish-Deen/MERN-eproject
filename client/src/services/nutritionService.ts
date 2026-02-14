// services/nutritionService.ts
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api/v1",
});

// ------------------ Types ------------------
export interface Meal {
  id: string;
  type: MealType;
  name: string;
  quantity: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  date: string;
}

export type MealType = "Breakfast" | "Lunch" | "Dinner" | "Snack";

// Backend response type
interface MealBackend {
  _id: string;
  mealType: MealType;
  foodName: string;
  quantity: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  date: string;
}

interface GetMealsResponse {
  data: MealBackend[];
}

// ------------------ Mapper ------------------
const mapMeal = (item: MealBackend): Meal => ({
  id: item._id,
  type: item.mealType,
  name: item.foodName,
  quantity: item.quantity,
  calories: item.calories,
  protein: item.protein,
  carbs: item.carbs,
  fats: item.fats,

  // ⚠ IMPORTANT: no timezone conversion
  date: item.date.split("T")[0],
});

// ------------------ API Calls ------------------

export const getMeals = async (): Promise<Meal[]> => {
  const res = await API.get<GetMealsResponse>("/getNutrition");
  return res.data.data.map(mapMeal);
};

export const addMeal = async (meal: Omit<Meal, "id">) => {
  return API.post("/addNutrition", {
    mealType: meal.type,
    foodName: meal.name,
    quantity: meal.quantity,
    calories: meal.calories,
    protein: meal.protein,
    carbs: meal.carbs,
    fats: meal.fats,
    date: meal.date,
  });
};

export const deleteMeal = async (id: string) => {
  return API.delete(`/deleteNutrition/${id}`);
};
