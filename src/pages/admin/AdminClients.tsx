import { useState } from "react";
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
import { Plus, Trash2, Save, Upload, Star, StarHalf, Edit } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

// Mock client data
const initialClients = [
  {
    id: 1,
    name: "Acme Corporation",
    logo: "https://placehold.co/200x80?text=Acme",
    industry: "Technology",
    testimonial: {
      quote:
        "Working with VersatileIT completely transformed our digital infrastructure. Their team's expertise in developing scalable solutions helped us grow our business exponentially.",
      author: "John Smith",
      position: "CTO, Acme Corporation",
      rating: 5,
    },
  },
  {
    id: 2,
    name: "Globex Innovations",
    logo: "https://placehold.co/200x80?text=Globex",
    industry: "Healthcare",
    testimonial: {
      quote:
        "The mobile application developed by VersatileIT has revolutionized how we interact with our patients. The intuitive design and robust functionality exceeded our expectations.",
      author: "Sarah Johnson",
      position: "CEO, Globex Innovations",
      rating: 4.5,
    },
  },
];

interface Testimonial {
  quote: string;
  author: string;
  position: string;
  rating: number;
}

interface Client {
  id: number;
  name: string;
  logo: string;
  industry: string;
  testimonial: Testimonial;
}

const AdminClients = () => {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const { toast } = useToast();

  const handleEditClient = (client: Client) => {
    setEditingClient({ ...client });
  };

  const handleSaveClient = () => {
    if (!editingClient) return;

    const updatedClients = clients.map((client) =>
      client.id === editingClient.id ? editingClient : client
    );

    setClients(updatedClients);
    setEditingClient(null);

    toast({
      title: "Client updated",
      description: `${editingClient.name} has been updated successfully.`,
    });
  };

  const handleAddNewClient = () => {
    const newClient: Client = {
      id: Date.now(),
      name: "New Client",
      logo: "https://placehold.co/200x80?text=New+Client",
      industry: "",
      testimonial: {
        quote: "",
        author: "",
        position: "",
        rating: 5,
      },
    };

    setClients([...clients, newClient]);
    setEditingClient(newClient);

    toast({
      title: "New client added",
      description: "Edit the client details.",
    });
  };

  const handleDeleteClient = (id: number) => {
    setClients(clients.filter((client) => client.id !== id));
    if (editingClient?.id === id) {
      setEditingClient(null);
    }

    toast({
      title: "Client deleted",
      description: "The client has been removed.",
      variant: "destructive",
    });
  };

  const renderRatingStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    return (
      <div className="flex">
        {[...Array(fullStars)].map((_, i) => (
          <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
        ))}
        {hasHalfStar && (
          <StarHalf className="h-5 w-5 text-yellow-500 fill-current" />
        )}
        {[...Array(5 - Math.ceil(rating))].map((_, i) => (
          <Star key={i + Math.ceil(rating)} className="h-5 w-5 text-gray-300" />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-bold tracking-tight font-display">
          Clients Management
        </h2>
        <Button onClick={handleAddNewClient} className="mt-4 md:mt-0">
          <Plus className="mr-2 h-4 w-4" /> Add New Client
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Clients List</CardTitle>
              <CardDescription>Manage your client portfolio</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {clients.map((client) => (
                  <div
                    key={client.id}
                    className={`p-3 border rounded-md cursor-pointer
                      ${
                        editingClient?.id === client.id
                          ? "bg-primary/10 border-primary"
                          : "hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                    onClick={() => handleEditClient(client)}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-gray-100 rounded-md flex items-center justify-center overflow-hidden mr-3">
                          <img
                            src={client.logo}
                            alt={client.name}
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{client.name}</p>
                          <p className="text-sm text-gray-500">
                            {client.industry}
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteClient(client.id);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          {editingClient ? (
            <Card>
              <CardHeader>
                <CardTitle>Edit Client</CardTitle>
                <CardDescription>
                  Update the client details and testimonial
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Client Name</label>
                  <Input
                    value={editingClient.name}
                    onChange={(e) =>
                      setEditingClient({
                        ...editingClient,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Industry</label>
                  <Input
                    value={editingClient.industry}
                    onChange={(e) =>
                      setEditingClient({
                        ...editingClient,
                        industry: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Logo URL</label>
                  <div className="flex items-center space-x-2">
                    <Input
                      value={editingClient.logo}
                      onChange={(e) =>
                        setEditingClient({
                          ...editingClient,
                          logo: e.target.value,
                        })
                      }
                      className="flex-1"
                    />
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" /> Upload
                    </Button>
                  </div>
                  <div className="mt-2 border rounded-md p-4 flex justify-center">
                    <img
                      src={editingClient.logo}
                      alt={editingClient.name}
                      className="max-h-20 object-contain"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h3 className="font-semibold text-lg mb-4">Testimonial</h3>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Quote</label>
                      <Textarea
                        value={editingClient.testimonial.quote}
                        onChange={(e) =>
                          setEditingClient({
                            ...editingClient,
                            testimonial: {
                              ...editingClient.testimonial,
                              quote: e.target.value,
                            },
                          })
                        }
                        rows={4}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          Author Name
                        </label>
                        <Input
                          value={editingClient.testimonial.author}
                          onChange={(e) =>
                            setEditingClient({
                              ...editingClient,
                              testimonial: {
                                ...editingClient.testimonial,
                                author: e.target.value,
                              },
                            })
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Position</label>
                        <Input
                          value={editingClient.testimonial.position}
                          onChange={(e) =>
                            setEditingClient({
                              ...editingClient,
                              testimonial: {
                                ...editingClient.testimonial,
                                position: e.target.value,
                              },
                            })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Rating (0-5)
                      </label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="range"
                          min="0"
                          max="5"
                          step="0.5"
                          value={editingClient.testimonial.rating}
                          onChange={(e) =>
                            setEditingClient({
                              ...editingClient,
                              testimonial: {
                                ...editingClient.testimonial,
                                rating: parseFloat(e.target.value),
                              },
                            })
                          }
                          className="w-full"
                        />
                        <span>{editingClient.testimonial.rating}</span>
                      </div>
                      {renderRatingStars(editingClient.testimonial.rating)}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-4">
                  <Button
                    variant="outline"
                    className="mr-2"
                    onClick={() => setEditingClient(null)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleSaveClient}>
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
                  Select a Client to Edit
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  Click on any client from the list to edit details and
                  testimonial
                </p>
                <Button onClick={handleAddNewClient}>
                  <Plus className="mr-2 h-4 w-4" /> Add New Client
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminClients;
