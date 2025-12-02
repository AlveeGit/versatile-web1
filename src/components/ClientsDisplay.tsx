import { useEffect, useState } from "react";

interface Client {
  id: number;
  name: string;
  logo: string;
  testimonial: string;
  author: string;
  position: string;
}

// Fallback clients if none in localStorage
const fallbackClients = [
  {
    id: 1,
    name: "TechCorp",
    logo: "https://placehold.co/200x100?text=TechCorp",
    testimonial:
      "VersatileIT transformed our digital presence with a sleek, user-friendly website that perfectly captures our brand identity. Their team was professional, responsive, and delivered beyond our expectations.",
    author: "John Smith",
    position: "CTO, TechCorp",
  },
  {
    id: 2,
    name: "InnovateLabs",
    logo: "https://placehold.co/200x100?text=InnovateLabs",
    testimonial:
      "The mobile application developed by VersatileIT has revolutionized how we interact with our customers. The attention to detail and innovative features have set us apart from competitors.",
    author: "Emily Johnson",
    position: "CEO, InnovateLabs",
  },
];

export function ClientsDisplay() {
  const [clients, setClients] = useState<Client[]>(fallbackClients);

  // Load clients data from localStorage
  useEffect(() => {
    const storedClients = localStorage.getItem("clients-data");
    if (storedClients) {
      try {
        setClients(JSON.parse(storedClients));
      } catch (error) {
        console.error("Error parsing clients data:", error);
      }
    }
  }, []);

  return (
    <div className="space-y-12">
      {/* Client Logos */}
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {clients.map((client) => (
          <div
            key={client.id}
            className="w-32 md:w-40 h-16 md:h-20 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300"
          >
            <img
              src={client.logo}
              alt={client.name}
              className="max-w-full max-h-full object-contain"
            />
          </div>
        ))}
      </div>

      {/* Testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {clients.slice(0, 4).map((client) => (
          <div
            key={client.id}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg"
          >
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="text-primary mb-4">
                  {/* Quote icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path>
                    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path>
                  </svg>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 italic">
                  "{client.testimonial}"
                </p>
              </div>
              <div>
                <p className="font-bold">{client.author}</p>
                <p className="text-gray-500 text-sm">{client.position}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ClientsDisplay;
