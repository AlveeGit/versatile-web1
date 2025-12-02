import {
  Code,
  Database,
  Globe,
  Smartphone,
  Server,
  LineChart,
} from "lucide-react";
import { useState } from "react";

const servicesData = [
  {
    id: 1,
    title: "Software Development",
    description:
      "Custom software solutions tailored to meet your specific business needs.",
    icon: <Code className="h-10 w-10 text-primary" />,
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
    icon: <Globe className="h-10 w-10 text-primary" />,
    features: [
      "Progressive Web Apps",
      "E-commerce Solutions",
      "Content Management Systems",
      "Web Portals & Dashboards",
    ],
  },
  {
    id: 3,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile solutions for iOS and Android.",
    icon: <Smartphone className="h-10 w-10 text-primary" />,
    features: [
      "iOS App Development",
      "Android App Development",
      "Cross-Platform Solutions",
      "Mobile App Optimization",
    ],
  },
  {
    id: 4,
    title: "Database Solutions",
    description:
      "Robust database design and management services for optimal performance.",
    icon: <Database className="h-10 w-10 text-primary" />,
    features: [
      "Database Design & Optimization",
      "Data Migration Services",
      "Database Administration",
      "Big Data Solutions",
    ],
  },
  {
    id: 5,
    title: "Cloud Solutions",
    description:
      "Secure, scalable cloud infrastructure and migration services.",
    icon: <Server className="h-10 w-10 text-primary" />,
    features: [
      "Cloud Migration",
      "Cloud Infrastructure Setup",
      "Hybrid Cloud Solutions",
      "DevOps Services",
    ],
  },
  {
    id: 6,
    title: "Business Intelligence",
    description:
      "Data analytics and BI solutions to drive better business decisions.",
    icon: <LineChart className="h-10 w-10 text-primary" />,
    features: [
      "Data Visualization",
      "Predictive Analytics",
      "Business Intelligence Dashboards",
      "Custom Reporting Solutions",
    ],
  },
];

const Services = () => {
  const [activeService, setActiveService] = useState<number | null>(null);

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="section-container">
        <div className="text-center mb-16 animate-fade-in">
          <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            Our Services
          </span>
          <h2 className="heading-lg mt-4 mb-6">
            Comprehensive IT Solutions for Your Business
          </h2>
          <p className="body-md max-w-3xl mx-auto">
            We provide end-to-end IT services designed to help your business
            grow, innovate, and stay ahead of the competition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="service-card group cursor-pointer"
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
            >
              <div className="relative overflow-hidden mb-6">
                <div className="p-4 rounded-xl bg-primary/10 inline-block">
                  {service.icon}
                </div>
                <div className="absolute inset-0 bg-primary/5 scale-0 group-hover:scale-100 rounded-xl transition-transform duration-300" />
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {service.description}
              </p>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  activeService === service.id ? "max-h-40" : "max-h-0"
                }`}
              >
                <ul className="space-y-2 pl-5 mt-4 list-disc">
                  {service.features.map((feature, index) => (
                    <li
                      key={index}
                      className="text-gray-600 dark:text-gray-300"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
                <button className="text-primary font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn more
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
