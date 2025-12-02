import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Activity,
  Users,
  Layout,
  FileText,
  MessageSquare,
  ArrowUpRight,
  Edit,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const stats = [
    {
      name: "Services",
      count: 6,
      icon: <Layout className="h-5 w-5" />,
      route: "/admin/services",
    },
    {
      name: "Clients",
      count: 24,
      icon: <Users className="h-5 w-5" />,
      route: "/admin/clients",
    },
    {
      name: "Team Members",
      count: 12,
      icon: <Users className="h-5 w-5" />,
      route: "/admin/team",
    },
    {
      name: "Projects",
      count: 32,
      icon: <FileText className="h-5 w-5" />,
      route: "/admin/portfolio",
    },
  ];

  const recentActivity = [
    { action: "Added new service", user: "admin", time: "2 hours ago" },
    { action: "Updated team member profile", user: "admin", time: "1 day ago" },
    { action: "Added new client", user: "admin", time: "2 days ago" },
    { action: "Updated homepage content", user: "admin", time: "3 days ago" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-bold tracking-tight font-display">
          Dashboard
        </h2>
        <div className="mt-4 md:mt-0 flex space-x-2">
          <Button
            onClick={() => navigate("/admin/services")}
            className="flex items-center gap-1"
          >
            <Plus className="h-4 w-4" /> Add New Content
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.name} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.name}
              </CardTitle>
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.count}</div>
            </CardContent>
            <CardFooter>
              <Button
                variant="ghost"
                className="p-0 h-auto text-xs text-primary flex items-center"
                onClick={() => navigate(stat.route)}
              >
                Manage {stat.name} <ArrowUpRight className="ml-1 h-3 w-3" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Content Sections</CardTitle>
            <CardDescription>Manage website content sections</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              {[
                "Hero",
                "Services",
                "About",
                "Portfolio",
                "Team",
                "Contact",
              ].map((section) => (
                <div
                  key={section}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <div className="flex items-center">
                    <Layout className="h-5 w-5 mr-3 text-primary" />
                    <span>{section} Section</span>
                  </div>
                  <Button size="sm" variant="ghost" className="gap-1">
                    <Edit className="h-4 w-4" /> Edit
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-xl">Recent Activity</CardTitle>
            <CardDescription>Latest changes to website content</CardDescription>
          </CardHeader>
          <CardContent className="max-h-96 overflow-auto">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 pb-4 border-b last:border-0"
                >
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Activity className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <div className="flex text-sm text-gray-500 dark:text-gray-400">
                      <span>by {activity.user}</span>
                      <span className="mx-2">•</span>
                      <span>{activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
