import { motion } from 'framer-motion';
import { 
  Dumbbell, 
  Flame, 
  Scale, 
  Target, 
  TrendingUp, 
  Clock,
  ArrowRight,
  Utensils,
  Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { 
  dashboardStats, 
  workouts, 
  meals, 
  currentUser,
  weightHistory 
} from '@/data/dummyData';
import { Progress } from '@/components/ui/progress';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function Dashboard() {
  const todayMeals = meals.filter(m => m.date === '2025-02-07');
  const recentWorkouts = workouts.slice(0, 3);

  return (
    <Layout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Welcome Section */}
        <motion.div variants={itemVariants} className="page-header">
          <h1 className="page-title">
            Welcome back, <span className="text-gradient-primary">{currentUser.name.split(' ')[0]}</span>! 👋
          </h1>
          <p className="page-description">Here's your fitness summary for today</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {/* Workouts This Week */}
          <div className="stat-card stat-card-primary col-span-1">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium opacity-90">Workouts</p>
                <p className="text-3xl font-bold mt-1">
                  {dashboardStats.workoutsThisWeek}/{dashboardStats.workoutGoal}
                </p>
                <p className="text-xs opacity-80 mt-1">This week</p>
              </div>
              <div className="p-2 rounded-lg bg-white/20">
                <Dumbbell className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3">
              <Progress 
                value={(dashboardStats.workoutsThisWeek / dashboardStats.workoutGoal) * 100} 
                className="h-1.5 bg-white/30"
              />
            </div>
          </div>

          {/* Calories Today */}
          <div className="stat-card stat-card-accent col-span-1">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium opacity-90">Calories</p>
                <p className="text-3xl font-bold mt-1">
                  {dashboardStats.caloriesToday.toLocaleString()}
                </p>
                <p className="text-xs opacity-80 mt-1">of {dashboardStats.calorieGoal} goal</p>
              </div>
              <div className="p-2 rounded-lg bg-white/20">
                <Flame className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3">
              <Progress 
                value={(dashboardStats.caloriesToday / dashboardStats.calorieGoal) * 100} 
                className="h-1.5 bg-white/30"
              />
            </div>
          </div>

          {/* Current Weight */}
          <div className="stat-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Weight</p>
                <p className="text-3xl font-bold mt-1">{dashboardStats.currentWeight} kg</p>
                <p className="text-xs text-success flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  -3kg from goal
                </p>
              </div>
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Scale className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Streak */}
          <div className="stat-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Streak</p>
                <p className="text-3xl font-bold mt-1">{dashboardStats.streak} days</p>
                <p className="text-xs text-muted-foreground mt-1">Keep it up! 🔥</p>
              </div>
              <div className="p-2 rounded-lg bg-accent/10 text-accent">
                <Zap className="w-5 h-5" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Weight Progress Chart */}
        <motion.div variants={itemVariants} className="chart-container">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title mb-0">Weight Progress</h2>
            <Link to="/progress" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weightHistory}>
                <defs>
                  <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(162, 72%, 42%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(162, 72%, 42%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  domain={['dataMin - 2', 'dataMax + 2']}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `${value}kg`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                  formatter={(value: number) => [`${value} kg`, 'Weight']}
                  labelFormatter={(label) => new Date(label).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                />
                <Area
                  type="monotone"
                  dataKey="weight"
                  stroke="hsl(162, 72%, 42%)"
                  strokeWidth={2}
                  fill="url(#weightGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Workouts */}
          <motion.div variants={itemVariants} className="stat-card p-0 overflow-hidden">
            <div className="flex items-center justify-between p-6 pb-4">
              <h2 className="section-title mb-0">Recent Workouts</h2>
              <Link to="/workouts" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-border">
              {recentWorkouts.map((workout) => (
                <div 
                  key={workout.id} 
                  className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className={`p-3 rounded-xl ${workout.category === 'Strength' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{workout.name}</p>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mt-0.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {workout.duration} min
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame className="w-3 h-3" />
                        {workout.caloriesBurned} cal
                      </span>
                    </div>
                  </div>
                  <span className="workout-tag hidden sm:flex">{workout.category}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Today's Nutrition */}
          <motion.div variants={itemVariants} className="stat-card p-0 overflow-hidden">
            <div className="flex items-center justify-between p-6 pb-4">
              <h2 className="section-title mb-0">Today's Nutrition</h2>
              <Link to="/nutrition" className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="divide-y divide-border">
              {todayMeals.slice(0, 4).map((meal) => (
                <div 
                  key={meal.id} 
                  className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="p-3 rounded-xl bg-success/10 text-success">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{meal.name}</p>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mt-0.5">
                      <span>{meal.calories} cal</span>
                      <span>P: {meal.protein}g</span>
                    </div>
                  </div>
                  <span className={`meal-badge ${
                    meal.type === 'Breakfast' ? 'meal-badge-breakfast' :
                    meal.type === 'Lunch' ? 'meal-badge-lunch' :
                    meal.type === 'Dinner' ? 'meal-badge-dinner' :
                    'meal-badge-snack'
                  }`}>
                    {meal.type}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
          <Link to="/workouts" className="btn-primary justify-center text-center">
            <Dumbbell className="w-5 h-5" />
            <span>Log Workout</span>
          </Link>
          <Link to="/nutrition" className="btn-outline justify-center text-center">
            <Utensils className="w-5 h-5" />
            <span>Log Meal</span>
          </Link>
        </motion.div>
      </motion.div>
    </Layout>
  );
}
