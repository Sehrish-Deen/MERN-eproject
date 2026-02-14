import { motion } from 'framer-motion';
import { 
  Bell, 
  Check, 
  Trophy, 
  Clock, 
  Info,
  Trash2
} from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { notifications, Notification } from '@/data/dummyData';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const notificationIcons = {
  reminder: Clock,
  achievement: Trophy,
  info: Info,
};

const notificationColors = {
  reminder: 'bg-primary/10 text-primary',
  achievement: 'bg-warning/10 text-warning',
  info: 'bg-muted text-muted-foreground',
};

export default function Notifications() {
  const [notificationList, setNotificationList] = useState(notifications);

  const unreadCount = notificationList.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotificationList(notificationList.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotificationList(notificationList.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotificationList(notificationList.filter(n => n.id !== id));
  };

  return (
    <Layout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6 max-w-2xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="flex items-center justify-between">
          <div>
            <h1 className="page-title">Notifications</h1>
            <p className="page-description">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="btn-outline text-sm px-4 py-2"
            >
              <Check className="w-4 h-4" />
              <span>Mark all read</span>
            </button>
          )}
        </motion.div>

        {/* Notifications List */}
        <motion.div variants={itemVariants} className="space-y-3">
          {notificationList.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">No notifications</p>
            </div>
          ) : (
            notificationList.map((notification) => {
              const Icon = notificationIcons[notification.type];
              return (
                <motion.div
                  key={notification.id}
                  variants={itemVariants}
                  className={cn(
                    "stat-card relative group cursor-pointer transition-all",
                    !notification.read && "ring-2 ring-primary/20 bg-primary/5"
                  )}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "p-3 rounded-xl flex-shrink-0",
                      notificationColors[notification.type]
                    )}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold">{notification.title}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {notification.message}
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(notification.id);
                          }}
                          className="p-2 rounded-lg hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        {notification.time}
                      </p>
                    </div>
                    {!notification.read && (
                      <span className="w-2.5 h-2.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </motion.div>
      </motion.div>
    </Layout>
  );
}
