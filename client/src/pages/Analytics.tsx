import { motion } from 'framer-motion';
import { 
  Flame, 
  Dumbbell,
  Calendar,
  Target
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useEffect, useState, useCallback } from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const COLORS = ['hsl(162, 72%, 42%)', 'hsl(16, 85%, 60%)', 'hsl(45, 93%, 55%)', 'hsl(210, 40%, 40%)'];

interface WeeklyWorkout {
  day: string;
  workouts: number;
  duration: number;
  calories: number;
}

interface WorkoutCategory {
  name: string;
  value: number;
}

interface MonthlyCalories {
  week: string;
  consumed: number;
  burned: number;
}

interface Macro {
  name: string;
  value: number;
  color: string;
}

interface DailyWorkoutResponse {
  _id: string;
  count: number;
}

interface WorkoutCategoryResponse {
  _id: string;
  count: number;
}

interface DailyCaloriesResponse {
  _id: string;
  totalCalories: number;
}

interface CaloriesByMealTypeResponse {
  _id: string; // mealType
  totalCalories: number;
}

interface WorkoutAnalyticsResponse {
  dailyWorkouts: DailyWorkoutResponse[];
  workoutsByCategory: WorkoutCategoryResponse[];
}

interface NutritionAnalyticsResponse {
  dailyCalories: DailyCaloriesResponse[];
  caloriesByMealType: CaloriesByMealTypeResponse[];
}

export default function Analytics() {
  const [weeklyWorkoutData, setWeeklyWorkoutData] = useState<WeeklyWorkout[]>([]);
  const [monthlyCalorieData, setMonthlyCalorieData] = useState<MonthlyCalories[]>([]);
  const [macroDistribution, setMacroDistribution] = useState<Macro[]>([]);
  const [workoutCategoryData, setWorkoutCategoryData] = useState<WorkoutCategory[]>([]);

  const fetchAnalytics = useCallback(async () => {
    try {
      // 🏋️ Workouts
      const workoutRes = await fetch("http://localhost:3000/api/v1/analytics/workouts");
      const workoutData: WorkoutAnalyticsResponse = await workoutRes.json();

      // 🍎 Nutrition
      const nutritionRes = await fetch("http://localhost:3000/api/v1/analytics/nutrition");
      const nutritionData: NutritionAnalyticsResponse = await nutritionRes.json();

      // Weekly workout data
      const formattedWeekly: WeeklyWorkout[] = workoutData.dailyWorkouts.map(item => ({
        day: new Date(item._id).toLocaleDateString("en-US", { weekday: "short" }),
        workouts: item.count,
        duration: item.count * 30, // optional: replace with actual duration if backend provides
        calories: item.count * 200  // optional: replace with actual burned calories if backend provides
      }));

      // Workout category chart
      const formattedCategory: WorkoutCategory[] = workoutData.workoutsByCategory.map(item => ({
        name: item._id,
        value: item.count
      }));

      // Monthly calories chart
      const formattedMonthly: MonthlyCalories[] = nutritionData.dailyCalories.map(item => ({
        week: item._id,
        consumed: item.totalCalories,
        burned: 0 // optional: replace with actual burned calories if backend provides
      }));

      // Macros dynamically from caloriesByMealType
      const formattedMacros: Macro[] = nutritionData.caloriesByMealType.map((item, index) => ({
        name: item._id,
        value: item.totalCalories,
        color: COLORS[index % COLORS.length]
      }));

      // Update state
      setWeeklyWorkoutData(formattedWeekly);
      setWorkoutCategoryData(formattedCategory);
      setMonthlyCalorieData(formattedMonthly);
      setMacroDistribution(formattedMacros);

    } catch (error) {
      console.error("Analytics fetch error:", error);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  const totalWorkouts = weeklyWorkoutData.reduce((sum, d) => sum + d.workouts, 0);
  const totalDuration = weeklyWorkoutData.reduce((sum, d) => sum + d.duration, 0);
  const totalCaloriesBurned = weeklyWorkoutData.reduce((sum, d) => sum + d.calories, 0);
  const avgDuration = totalWorkouts > 0 ? Math.round(totalDuration / totalWorkouts) : 0;

  return (
    <Layout>
      <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
        {/* HEADER */}
        <motion.div variants={itemVariants}>
          <h1 className="page-title">Analytics</h1>
          <p className="page-description">Insights into your fitness performance</p>
        </motion.div>

        {/* SUMMARY CARDS */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="stat-card">
            <Dumbbell className="w-6 h-6 text-primary mb-2" />
            <p className="text-3xl font-bold">{totalWorkouts}</p>
            <p className="text-sm text-muted-foreground">Workouts This Week</p>
          </div>

          <div className="stat-card">
            <Calendar className="w-6 h-6 text-accent mb-2" />
            <p className="text-3xl font-bold">{avgDuration} min</p>
            <p className="text-sm text-muted-foreground">Avg Duration</p>
          </div>

          <div className="stat-card">
            <Flame className="w-6 h-6 text-destructive mb-2" />
            <p className="text-3xl font-bold">{totalCaloriesBurned.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Calories Burned</p>
          </div>

          <div className="stat-card">
            <Target className="w-6 h-6 text-success mb-2" />
            <p className="text-3xl font-bold">100%</p>
            <p className="text-sm text-muted-foreground">Weekly Goal</p>
          </div>
        </motion.div>

        {/* TABS */}
        <motion.div variants={itemVariants}>
          <Tabs defaultValue="workouts" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="workouts">Workouts</TabsTrigger>
              <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
            </TabsList>

            {/* WORKOUT TAB */}
            <TabsContent value="workouts" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 chart-container">
                  <h2 className="section-title">Weekly Workout Activity</h2>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklyWorkoutData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Bar dataKey="duration" fill="hsl(162, 72%, 42%)" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="chart-container">
                  <h2 className="section-title">Workout Types</h2>
                  <div className="h-72 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={workoutCategoryData}
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {workoutCategoryData.map((_, index) => (
                            <Cell key={index} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="chart-container">
                <h2 className="section-title">Calories Burned This Week</h2>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyWorkoutData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Area type="monotone" dataKey="calories" stroke="hsl(16, 85%, 60%)" strokeWidth={3} fill="hsl(16, 85%, 60%)" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </TabsContent>

            {/* NUTRITION TAB */}
            <TabsContent value="nutrition" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 chart-container">
                  <h2 className="section-title">Monthly Calorie Overview</h2>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={monthlyCalorieData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="week" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Bar dataKey="consumed" fill="hsl(162, 72%, 42%)" radius={[6, 6, 0, 0]} name="Calories Consumed" />
                        <Bar dataKey="burned" fill="hsl(16, 85%, 60%)" radius={[6, 6, 0, 0]} name="Calories Burned" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="chart-container">
                  <h2 className="section-title">Today's Macros</h2>
                  <div className="h-72 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={macroDistribution}
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {macroDistribution.map((entry, index) => (
                            <Cell key={index} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {macroDistribution.map((macro) => (
                  <div key={macro.name} className="stat-card text-center">
                    <p className="text-3xl font-bold" style={{ color: macro.color }}>
                      {macro.value}g
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">{macro.name}</p>
                  </div>
                ))}
              </div>
            </TabsContent>

          </Tabs>
        </motion.div>
      </motion.div>
    </Layout>
  );
}
