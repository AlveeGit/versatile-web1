import { NavLink } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import {
  LayoutDashboard,
  Grid,
  Users,
  Store,
  Briefcase,
  Settings,
  ChevronLeft,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface AdminSidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const AdminSidebar = ({ isOpen, setIsOpen }: AdminSidebarProps) => {
  const { user, logout } = useAuth();

  const navItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/admin" },
    { name: "Services", icon: <Grid size={20} />, path: "/admin/services" },
    { name: "Clients", icon: <Store size={20} />, path: "/admin/clients" },
    { name: "Team", icon: <Users size={20} />, path: "/admin/team" },
    {
      name: "Portfolio",
      icon: <Briefcase size={20} />,
      path: "/admin/portfolio",
    },
  ];

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-20 flex flex-col bg-white dark:bg-gray-950 shadow-lg transition-all duration-300 lg:relative",
        isOpen ? "w-64" : "w-0 lg:w-20 overflow-hidden"
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800">
        {isOpen ? (
          <h2 className="text-xl font-display font-bold text-primary">
            Admin CMS
          </h2>
        ) : (
          <span className="text-xl font-bold text-primary">CMS</span>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:flex hidden"
        >
          <ChevronLeft
            className={cn(
              "h-5 w-5 transition-transform",
              !isOpen && "rotate-180"
            )}
          />
        </Button>
      </div>

      {/* User info */}
      <div
        className={cn(
          "px-4 py-4 border-b border-gray-200 dark:border-gray-800",
          !isOpen && "text-center"
        )}
      >
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
            {user?.username.charAt(0).toUpperCase()}
          </div>
          {isOpen && (
            <div>
              <p className="font-medium">{user?.username}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                {user?.role}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                end={item.path === "/admin"}
                className={({ isActive }) =>
                  cn(
                    "flex items-center px-4 py-2.5 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800",
                    !isOpen && "justify-center"
                  )
                }
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {isOpen && <span className="ml-3">{item.name}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20",
            !isOpen && "justify-center"
          )}
          onClick={logout}
        >
          <LogOut size={20} />
          {isOpen && <span className="ml-2">Logout</span>}
        </Button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
