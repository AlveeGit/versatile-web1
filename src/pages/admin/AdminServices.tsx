import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Plus,
  Trash2,
  Save,
  Code,
  Globe,
  Smartphone,
  Database,
  Server,
  LineChart,
  Edit,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

// Mock data for services
const initialServices = [
  {
    id: 1,
    title: "Software Development",
    description:
      "Custom software solutions tailored to meet your specific business needs.",
    icon: "Code",
    features: [
      "Custom Business Applications",
      "Enterprise Software Solutions",
      "SaaS Product Development",
      "Legacy System Modernization",
    ],
  },
  {
    id: 2,
    title: "Web Development",
    description:
      "Responsive web applications that deliver exceptional user experiences.",
    icon: "Globe",
    features: [
      "Progressive Web Apps",
      "E-commerce Solutions",
      "Content Management Systems",
      "Web Portals & Dashboards",
    ],
  },
];

const iconComponents: Record<string, JSX.Element> = {
  Code: <Code className="h-6 w-6 text-primary" />,
  Globe: <Globe className="h-6 w-6 text-primary" />,
  Smartphone: <Smartphone className="h-6 w-6 text-primary" />,
  Database: <Database className="h-6 w-6 text-primary" />,
  Server: <Server className="h-6 w-6 text-primary" />,
  LineChart: <LineChart className="h-6 w-6 text-primary" />,
};

const iconOptions = [
  { value: "Code", label: "Code" },
  { value: "Globe", label: "Globe" },
  { value: "Smartphone", label: "Smartphone" },
  { value: "Database", label: "Database" },
  { value: "Server", label: "Server" },
  { value: "LineChart", label: "LineChart" },
];

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

const AdminServices = () => {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [newFeature, setNewFeature] = useState("");
  const { toast } = useToast();

  // Load any existing services from localStorage
  useEffect(() => {
    const storedServices = localStorage.getItem("services-data");
    if (storedServices) {
      try {
        setServices(JSON.parse(storedServices));
      } catch (error) {
        console.error("Error parsing services data:", error);
      }
    }
  }, []);

  // Save services to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("services-data", JSON.stringify(services));
  }, [services]);

  const handleEditService = (service: Service) => {
    setEditingService({ ...service });
  };

  const handleSaveService = () => {
    if (!editingService) return;

    const updatedServices = services.map((service) =>
      service.id === editingService.id ? editingService : service
    );

    setServices(updatedServices);
    setEditingService(null);

    toast({
      title: "Service updated",
      description: `${editingService.title} has been updated successfully.`,
    });
  };

  const handleAddNewService = () => {
    const newService: Service = {
      id: Date.now(),
      title: "New Service",
      description: "Service description goes here",
      icon: "Code",
      features: ["Feature 1"],
    };

    setServices([...services, newService]);
    setEditingService(newService);

    toast({
      title: "New service added",
      description: "Edit the service details.",
    });
  };

  const handleDeleteService = (id: number) => {
    setServices(services.filter((service) => service.id !== id));
    if (editingService?.id === id) {
      setEditingService(null);
    }

    toast({
      title: "Service deleted",
      description: "The service has been removed.",
      variant: "destructive",
    });
  };

  const handleAddFeature = () => {
    if (!editingService || !newFeature.trim()) return;

    setEditingService({
      ...editingService,
      features: [...editingService.features, newFeature.trim()],
    });

    setNewFeature("");
  };

  const handleRemoveFeature = (index: number) => {
    if (!editingService) return;

    const updatedFeatures = [...editingService.features];
    updatedFeatures.splice(index, 1);

    setEditingService({
      ...editingService,
      features: updatedFeatures,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-bold tracking-tight font-display">
          Services Management
        </h2>
        <Button onClick={handleAddNewService} className="mt-4 md:mt-0">
          <Plus className="mr-2 h-4 w-4" /> Add New Service
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Services List</CardTitle>
              <CardDescription>Manage your service offerings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {services.map((service) => (
                  <div
                    key={service.id}
                    className={`p-3 border rounded-md cursor-pointer flex justify-between items-center
                      ${
                        editingService?.id === service.id
                          ? "bg-primary/10 border-primary"
                          : "hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                    onClick={() => handleEditService(service)}
                  >
                    <div className="flex items-center">
                      <div className="mr-3">{iconComponents[service.icon]}</div>
                      <span>{service.title}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="opacity-0 group-hover:opacity-100 hover:text-red-500"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteService(service.id);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          {editingService ? (
            <Card>
              <CardHeader>
                <CardTitle>Edit Service</CardTitle>
                <CardDescription>Update the service details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Service Title</label>
                  <Input
                    value={editingService.title}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        title: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    value={editingService.description}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        description: e.target.value,
                      })
                    }
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Icon</label>
                  <select
                    value={editingService.icon}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        icon: e.target.value,
                      })
                    }
                    className="w-full p-2 border rounded-md"
                  >
                    {iconOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Features</label>
                  <div className="space-y-2">
                    {editingService.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <Input
                          value={feature}
                          onChange={(e) => {
                            const updated = [...editingService.features];
                            updated[index] = e.target.value;
                            setEditingService({
                              ...editingService,
                              features: updated,
                            });
                          }}
                          className="flex-1"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="ml-2 text-red-500"
                          onClick={() => handleRemoveFeature(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Add new feature"
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                  />
                  <Button onClick={handleAddFeature}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <div className="flex justify-end mt-4">
                  <Button
                    variant="outline"
                    className="mr-2"
                    onClick={() => setEditingService(null)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleSaveService}>
                    <Save className="h-4 w-4 mr-2" /> Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center p-8">
                <div className="bg-primary/10 rounded-full p-4 inline-block mb-4">
                  <Edit className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-medium mb-2">
                  Select a Service to Edit
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  Click on any service from the list to edit its details
                </p>
                <Button onClick={handleAddNewService}>
                  <Plus className="mr-2 h-4 w-4" /> Add New Service
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminServices;
