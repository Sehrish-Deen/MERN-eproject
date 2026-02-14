import { motion } from 'framer-motion';
import { 
  FileText, 
  Download, 
  Calendar, 
  TrendingUp,
  Dumbbell,
  Flame,
  Scale,
  Target
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { 
  dashboardStats, 
  workouts, 
  weightHistory,
  currentUser 
} from '@/data/dummyData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function Reports() {
  const [reportPeriod, setReportPeriod] = useState('week');

  const totalWorkouts = workouts.length;
  const totalCaloriesBurned = workouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
  const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
  const weightLost = weightHistory[0].weight - weightHistory[weightHistory.length - 1].weight;

  return (
    <Layout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="page-title">Reports</h1>
            <p className="page-description">Your fitness progress reports</p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={reportPeriod} onValueChange={setReportPeriod}>
              <SelectTrigger className="w-40">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Report Summary */}
        <motion.div variants={itemVariants} className="stat-card stat-card-primary">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl bg-white/20">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Fitness Progress Report</h2>
              <p className="opacity-80">
                {reportPeriod === 'week' && 'February 1 - 7, 2025'}
                {reportPeriod === 'month' && 'February 2025'}
                {reportPeriod === 'quarter' && 'Q1 2025'}
                {reportPeriod === 'year' && '2025'}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-white/10">
              <Dumbbell className="w-5 h-5 mb-2 opacity-80" />
              <p className="text-2xl font-bold">{totalWorkouts}</p>
              <p className="text-sm opacity-80">Workouts</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <Flame className="w-5 h-5 mb-2 opacity-80" />
              <p className="text-2xl font-bold">{totalCaloriesBurned.toLocaleString()}</p>
              <p className="text-sm opacity-80">Calories Burned</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <Scale className="w-5 h-5 mb-2 opacity-80" />
              <p className="text-2xl font-bold">-{weightLost.toFixed(1)} kg</p>
              <p className="text-sm opacity-80">Weight Lost</p>
            </div>
            <div className="p-4 rounded-xl bg-white/10">
              <Target className="w-5 h-5 mb-2 opacity-80" />
              <p className="text-2xl font-bold">{Math.round(totalDuration / 60)} hrs</p>
              <p className="text-sm opacity-80">Training Time</p>
            </div>
          </div>
        </motion.div>

        {/* Report Details */}
        <motion.div variants={itemVariants} className="grid lg:grid-cols-2 gap-6">
          {/* Workout Summary */}
          <div className="stat-card">
            <h3 className="section-title flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-primary" />
              Workout Summary
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                <span>Total Workouts</span>
                <span className="font-semibold">{totalWorkouts}</span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                <span>Strength Sessions</span>
                <span className="font-semibold">
                  {workouts.filter(w => w.category === 'Strength').length}
                </span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                <span>Cardio Sessions</span>
                <span className="font-semibold">
                  {workouts.filter(w => w.category === 'Cardio').length}
                </span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                <span>Total Duration</span>
                <span className="font-semibold">{totalDuration} min</span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                <span>Avg Workout Duration</span>
                <span className="font-semibold">{Math.round(totalDuration / totalWorkouts)} min</span>
              </div>
            </div>
          </div>

          {/* Progress Summary */}
          <div className="stat-card">
            <h3 className="section-title flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-success" />
              Progress Summary
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                <span>Starting Weight</span>
                <span className="font-semibold">{weightHistory[0].weight} kg</span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                <span>Current Weight</span>
                <span className="font-semibold">{currentUser.weight} kg</span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                <span>Weight Change</span>
                <span className="font-semibold text-success">-{weightLost.toFixed(1)} kg</span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                <span>Current Streak</span>
                <span className="font-semibold">{dashboardStats.streak} days</span>
              </div>
              <div className="flex justify-between p-3 rounded-lg bg-muted/50">
                <span>Goal Progress</span>
                <span className="font-semibold">75%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Export Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
          <button className="btn-primary flex-1">
            <Download className="w-5 h-5" />
            <span>Export as PDF</span>
          </button>
          <button className="btn-outline flex-1">
            <Download className="w-5 h-5" />
            <span>Export as CSV</span>
          </button>
        </motion.div>
      </motion.div>
    </Layout>
  );
}
