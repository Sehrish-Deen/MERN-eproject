import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Calendar, 
  Target, 
  Edit2, 
  Scale,
  Ruler,
  Award,
  Dumbbell,
  Flame
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { currentUser, dashboardStats, workouts } from '@/data/dummyData';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function Profile() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const totalWorkouts = workouts.length;
  const totalCaloriesBurned = workouts.reduce((sum, w) => sum + w.caloriesBurned, 0);

  return (
    <Layout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6 max-w-4xl mx-auto"
      >
        {/* Profile Header */}
        <motion.div 
          variants={itemVariants}
          className="stat-card stat-card-primary p-8"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative">
              <img
                src={currentUser.profilePicture}
                alt={currentUser.name}
                className="w-28 h-28 rounded-full object-cover ring-4 ring-white/30"
              />
              <div className="absolute -bottom-2 -right-2 p-2 rounded-full bg-white/20 backdrop-blur-sm">
                <Award className="w-5 h-5" />
              </div>
            </div>
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-bold">{currentUser.name}</h1>
              <p className="opacity-80 mt-1">{currentUser.email}</p>
              <p className="text-sm opacity-70 mt-2">{currentUser.goal}</p>
            </div>
            <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
              <DialogTrigger asChild>
                <button className="px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors flex items-center gap-2">
                  <Edit2 className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                </DialogHeader>
                <ProfileForm onClose={() => setIsEditModalOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="stat-card text-center">
            <Dumbbell className="w-6 h-6 mx-auto text-primary mb-2" />
            <p className="text-2xl font-bold">{totalWorkouts}</p>
            <p className="text-sm text-muted-foreground">Total Workouts</p>
          </div>
          <div className="stat-card text-center">
            <Flame className="w-6 h-6 mx-auto text-accent mb-2" />
            <p className="text-2xl font-bold">{totalCaloriesBurned.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Calories Burned</p>
          </div>
          <div className="stat-card text-center">
            <Award className="w-6 h-6 mx-auto text-warning mb-2" />
            <p className="text-2xl font-bold">{dashboardStats.streak}</p>
            <p className="text-sm text-muted-foreground">Day Streak</p>
          </div>
          <div className="stat-card text-center">
            <Target className="w-6 h-6 mx-auto text-success mb-2" />
            <p className="text-2xl font-bold">5</p>
            <p className="text-sm text-muted-foreground">Goals Achieved</p>
          </div>
        </motion.div>

        {/* Personal Information */}
        <motion.div variants={itemVariants} className="stat-card">
          <h2 className="section-title">Personal Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <User className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Full Name</p>
                <p className="font-medium">{currentUser.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{currentUser.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <Scale className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Current Weight</p>
                <p className="font-medium">{currentUser.weight} kg</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <Ruler className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Height</p>
                <p className="font-medium">{currentUser.height} cm</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Age</p>
                <p className="font-medium">{currentUser.age} years</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="font-medium">
                  {new Date(currentUser.joinDate).toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Fitness Goals */}
        <motion.div variants={itemVariants} className="stat-card">
          <h2 className="section-title">Fitness Goals</h2>
          <div className="p-4 rounded-lg bg-muted/50">
            <div className="flex items-start gap-3">
              <Target className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium">{currentUser.goal}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Target: Reach 72kg and run 5K under 25 minutes
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Layout>
  );
}

function ProfileForm({ onClose }: { onClose: () => void }) {
  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
      <div className="flex justify-center mb-4">
        <div className="relative">
          <img
            src={currentUser.profilePicture}
            alt={currentUser.name}
            className="w-24 h-24 rounded-full object-cover ring-4 ring-primary/20"
          />
          <button
            type="button"
            className="absolute bottom-0 right-0 p-2 rounded-full bg-primary text-primary-foreground"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">Full Name</label>
        <input
          type="text"
          defaultValue={currentUser.name}
          className="input-fitness"
        />
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">Email</label>
        <input
          type="email"
          defaultValue={currentUser.email}
          className="input-fitness"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="text-sm font-medium mb-1.5 block">Weight (kg)</label>
          <input
            type="number"
            defaultValue={currentUser.weight}
            className="input-fitness"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Height (cm)</label>
          <input
            type="number"
            defaultValue={currentUser.height}
            className="input-fitness"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Age</label>
          <input
            type="number"
            defaultValue={currentUser.age}
            className="input-fitness"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium mb-1.5 block">Fitness Goal</label>
        <textarea
          defaultValue={currentUser.goal}
          className="input-fitness min-h-[80px] resize-none"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="btn-outline flex-1">
          Cancel
        </button>
        <button type="submit" className="btn-primary flex-1">
          Save Changes
        </button>
      </div>
    </form>
  );
}
