import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Ticket, 
  Users, 
  Settings, 
  LogOut,
  Plus,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  onCreateTicket: () => void;
}

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '#', current: true },
  { name: 'All Tickets', icon: Ticket, href: '#', current: false },
  { name: 'Team', icon: Users, href: '#', current: false, adminOnly: true },
  { name: 'Settings', icon: Settings, href: '#', current: false },
];

export function Sidebar({ onCreateTicket }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const roleColors = {
    admin: 'bg-primary/20 text-primary',
    support: 'bg-status-progress/20 text-status-progress',
    user: 'bg-status-open/20 text-status-open'
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="flex flex-col w-64 border-r border-border bg-sidebar h-screen sticky top-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
          <Ticket className="w-4 h-4 text-primary-foreground" />
        </div>
        <span className="font-semibold text-lg text-foreground">Ticket Buddy</span>
      </div>

      {/* Create Button */}
      <div className="px-4 py-4">
        <Button 
          onClick={onCreateTicket}
          className="w-full gradient-primary hover:opacity-90 transition-opacity shadow-glow"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Ticket
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1">
        {navigation.map((item) => {
          if (item.adminOnly && user?.role !== 'admin') return null;
          
          return (
            <a
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group',
                item.current
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
              )}
            >
              <item.icon className={cn(
                'w-5 h-5 transition-colors',
                item.current ? 'text-primary' : 'text-muted-foreground group-hover:text-primary'
              )} />
              {item.name}
              {item.current && (
                <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
              )}
            </a>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        {user && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-sidebar-accent/50">
            <Avatar className="w-10 h-10 ring-2 ring-border">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {user.name}
              </p>
              <span className={cn(
                'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize',
                roleColors[user.role as keyof typeof roleColors]
              )}>
                {user.role}
              </span>
            </div>
            <button 
              onClick={handleLogout}
              className="p-1.5 rounded-lg hover:bg-sidebar-accent transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
