import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Scale, 
  Ruler, 
  Target,
  Dumbbell,
  Timer,
  Plus
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { 
  weightHistory, 
  bodyMeasurements, 
  performanceMetrics,
  currentUser 
} from '@/data/dummyData';
import { 
  AreaChart, 
  Area, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  CartesianGrid 
} from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function Progress() {
  const latestWeight = weightHistory[weightHistory.length - 1];
  const previousWeight = weightHistory[weightHistory.length - 2];
  const weightChange = latestWeight.weight - previousWeight.weight;
  const startWeight = weightHistory[0].weight;
  const totalWeightLoss = startWeight - latestWeight.weight;

  const latestMeasurements = bodyMeasurements[bodyMeasurements.length - 1];
  const previousMeasurements = bodyMeasurements[bodyMeasurements.length - 2];

  return (
    <Layout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <h1 className="page-title">Progress Tracking</h1>
          <p className="page-description">Monitor your fitness journey</p>
        </motion.div>

        {/* Weight Summary Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="stat-card stat-card-primary">
            <Scale className="w-6 h-6 mb-2 opacity-80" />
            <p className="text-3xl font-bold">{latestWeight.weight} kg</p>
            <p className="text-sm opacity-80">Current Weight</p>
          </div>
          <div className="stat-card">
            <div className="flex items-center gap-2 mb-2">
              {weightChange < 0 ? (
                <TrendingDown className="w-6 h-6 text-success" />
              ) : (
                <TrendingUp className="w-6 h-6 text-destructive" />
              )}
            </div>
            <p className="text-3xl font-bold">
              {weightChange > 0 ? '+' : ''}{weightChange.toFixed(1)} kg
            </p>
            <p className="text-sm text-muted-foreground">This Week</p>
          </div>
          <div className="stat-card">
            <Target className="w-6 h-6 text-primary mb-2" />
            <p className="text-3xl font-bold">-{totalWeightLoss.toFixed(1)} kg</p>
            <p className="text-sm text-muted-foreground">Total Progress</p>
          </div>
          <div className="stat-card">
            <Target className="w-6 h-6 text-accent mb-2" />
            <p className="text-3xl font-bold">72 kg</p>
            <p className="text-sm text-muted-foreground">Goal Weight</p>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div variants={itemVariants}>
          <Tabs defaultValue="weight" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="weight">Weight</TabsTrigger>
              <TabsTrigger value="measurements">Measurements</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
            </TabsList>

            {/* Weight Tab */}
            <TabsContent value="weight">
              <div className="chart-container">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="section-title mb-0">Weight History</h2>
                  <button className="btn-outline text-sm px-4 py-2">
                    <Plus className="w-4 h-4" />
                    <span>Log Weight</span>
                  </button>
                </div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weightHistory}>
                      <defs>
                        <linearGradient id="weightGradientLarge" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(162, 72%, 42%)" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="hsl(162, 72%, 42%)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="date" 
                        tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis 
                        domain={['dataMin - 2', 'dataMax + 2']}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(value) => `${value}kg`}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                        formatter={(value: number) => [`${value} kg`, 'Weight']}
                        labelFormatter={(label) => new Date(label).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                      />
                      <Area
                        type="monotone"
                        dataKey="weight"
                        stroke="hsl(162, 72%, 42%)"
                        strokeWidth={3}
                        fill="url(#weightGradientLarge)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </TabsContent>

            {/* Measurements Tab */}
            <TabsContent value="measurements">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="stat-card">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Body Measurements</h3>
                    <button className="btn-outline text-sm px-4 py-2">
                      <Plus className="w-4 h-4" />
                      <span>Update</span>
                    </button>
                  </div>
                  <div className="space-y-4">
                    {[
                      { label: 'Chest', current: latestMeasurements.chest, previous: previousMeasurements.chest },
                      { label: 'Waist', current: latestMeasurements.waist, previous: previousMeasurements.waist },
                      { label: 'Hips', current: latestMeasurements.hips, previous: previousMeasurements.hips },
                      { label: 'Biceps', current: latestMeasurements.biceps, previous: previousMeasurements.biceps },
                      { label: 'Thighs', current: latestMeasurements.thighs, previous: previousMeasurements.thighs },
                    ].map((item) => {
                      const change = item.current - item.previous;
                      return (
                        <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                          <div className="flex items-center gap-3">
                            <Ruler className="w-5 h-5 text-muted-foreground" />
                            <span className="font-medium">{item.label}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{item.current} cm</span>
                            <span className={`text-sm ${change < 0 ? 'text-success' : change > 0 ? 'text-accent' : 'text-muted-foreground'}`}>
                              {change > 0 ? '+' : ''}{change} cm
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="stat-card">
                  <h3 className="font-semibold mb-4">Measurement History</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={bodyMeasurements}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis 
                          dataKey="date" 
                          tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short' })}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                        />
                        <Line type="monotone" dataKey="chest" stroke="hsl(162, 72%, 42%)" strokeWidth={2} dot={{ r: 4 }} />
                        <Line type="monotone" dataKey="waist" stroke="hsl(16, 85%, 60%)" strokeWidth={2} dot={{ r: 4 }} />
                        <Line type="monotone" dataKey="hips" stroke="hsl(45, 93%, 55%)" strokeWidth={2} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-4 mt-4 text-sm">
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-primary" />
                      Chest
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-accent" />
                      Waist
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-warning" />
                      Hips
                    </span>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="chart-container">
                  <div className="flex items-center gap-2 mb-4">
                    <Dumbbell className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Strength Progress</h3>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={performanceMetrics.benchPress}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => `${v}kg`} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                          formatter={(value: number) => [`${value} kg`, 'Bench Press']}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="weight" 
                          stroke="hsl(162, 72%, 42%)" 
                          strokeWidth={3}
                          dot={{ r: 5, fill: 'hsl(162, 72%, 42%)' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-sm text-muted-foreground text-center mt-2">Bench Press Progress</p>
                </div>

                <div className="chart-container">
                  <div className="flex items-center gap-2 mb-4">
                    <Timer className="w-5 h-5 text-accent" />
                    <h3 className="font-semibold">Running Pace</h3>
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={performanceMetrics.runningPace}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tickFormatter={(v) => `${v} min/km`}
                          reversed
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px'
                          }}
                          formatter={(value: number) => [`${value} min/km`, 'Pace']}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="pace" 
                          stroke="hsl(16, 85%, 60%)" 
                          strokeWidth={3}
                          dot={{ r: 5, fill: 'hsl(16, 85%, 60%)' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <p className="text-sm text-muted-foreground text-center mt-2">5K Run Pace (lower is better)</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>
    </Layout>
  );
}
