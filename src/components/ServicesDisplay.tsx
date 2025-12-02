import { useState, useEffect } from "react";
import {
  Code,
  Globe,
  Smartphone,
  Database,
  Server,
  LineChart,
} from "lucide-react";

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

// Fallback services if none in localStorage
const fallbackServices = [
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

export function ServicesDisplay() {
  const [services, setServices] = useState<Service[]>(fallbackServices);

  // Load services from localStorage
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

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service) => (
        <div
          key={service.id}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        >
          <div className="bg-primary/10 p-3 rounded-lg w-fit mb-5">
            {iconComponents[service.icon] || (
              <Code className="h-6 w-6 text-primary" />
            )}
          </div>
          <h3 className="text-xl font-bold mb-3">{service.title}</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-5">
            {service.description}
          </p>
          <ul className="space-y-2">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-center">
                <span className="mr-2 text-primary">•</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default ServicesDisplay;
