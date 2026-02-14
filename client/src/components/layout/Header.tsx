import { Link } from 'react-router-dom';
import { Bell, Search, Menu } from 'lucide-react';
import { currentUser, notifications } from '@/data/dummyData';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-xl border-b border-border">
      <div className="flex items-center justify-between px-4 lg:px-6 py-4">
        {/* Left: Mobile Menu & Search */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <button className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors">
                <Menu className="w-5 h-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0">
              <MobileMenu />
            </SheetContent>
          </Sheet>

          {/* Search */}
          <div className="relative">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Search className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {searchOpen && (
            <div className="absolute top-full left-0 right-0 p-4 bg-card border-b border-border animate-slide-in-up">
              <input
                type="text"
                placeholder="Search workouts, meals, exercises..."
                className="input-fitness w-full"
                autoFocus
              />
            </div>
          )}
        </div>

        {/* Right: Notifications & Profile */}
        <div className="flex items-center gap-3">
          <Link
            to="/notifications"
            className="relative p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <Bell className="w-5 h-5 text-muted-foreground" />
            {unreadCount > 0 && (
              <span className="notification-dot" />
            )}
          </Link>

          <Link to="/profile" className="flex items-center gap-3">
            <img
              src={currentUser.profilePicture}
              alt={currentUser.name}
              className="w-9 h-9 rounded-full object-cover ring-2 ring-primary/20"
            />
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium leading-tight">{currentUser.name}</p>
              <p className="text-xs text-muted-foreground">View Profile</p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
