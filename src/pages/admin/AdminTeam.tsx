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
import {
  Plus,
  Trash2,
  Save,
  Upload,
  Edit,
  Facebook,
  Twitter,
  Linkedin,
  Github,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

// Mock team data
const initialTeam = [
  {
    id: 1,
    name: "Alex Johnson",
    role: "CEO & Founder",
    bio: "Alex has over 15 years of experience in software development and business leadership. He founded VersatileIT with a vision to create innovative technology solutions that help businesses thrive in the digital age.",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    social: {
      linkedin: "https://linkedin.com/in/alexjohnson",
      twitter: "https://twitter.com/alexjohnson",
      github: "https://github.com/alexjohnson",
      facebook: "https://facebook.com/alexjohnson",
    },
  },
  {
    id: 2,
    name: "Samantha Lee",
    role: "CTO",
    bio: "Samantha is an expert in cloud architecture and emerging technologies. She leads our technical team and ensures we're always at the cutting edge of technological innovation.",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    social: {
      linkedin: "https://linkedin.com/in/samanthalee",
      twitter: "https://twitter.com/samanthalee",
      github: "https://github.com/samanthalee",
      facebook: "",
    },
  },
];

interface Social {
  linkedin: string;
  twitter: string;
  github: string;
  facebook: string;
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  photo: string;
  social: Social;
}

const AdminTeam = () => {
  const [team, setTeam] = useState<TeamMember[]>(initialTeam);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const { toast } = useToast();

  const handleEditMember = (member: TeamMember) => {
    setEditingMember({ ...member });
  };

  const handleSaveMember = () => {
    if (!editingMember) return;

    const updatedTeam = team.map((member) =>
      member.id === editingMember.id ? editingMember : member
    );

    setTeam(updatedTeam);
    setEditingMember(null);

    toast({
      title: "Team member updated",
      description: `${editingMember.name}'s profile has been updated successfully.`,
    });
  };

  const handleAddNewMember = () => {
    const newMember: TeamMember = {
      id: Date.now(),
      name: "New Team Member",
      role: "Position",
      bio: "",
      photo: "https://randomuser.me/api/portraits/lego/1.jpg",
      social: {
        linkedin: "",
        twitter: "",
        github: "",
        facebook: "",
      },
    };

    setTeam([...team, newMember]);
    setEditingMember(newMember);

    toast({
      title: "New team member added",
      description: "Edit the team member details.",
    });
  };

  const handleDeleteMember = (id: number) => {
    setTeam(team.filter((member) => member.id !== id));
    if (editingMember?.id === id) {
      setEditingMember(null);
    }

    toast({
      title: "Team member deleted",
      description: "The team member has been removed.",
      variant: "destructive",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-bold tracking-tight font-display">
          Team Management
        </h2>
        <Button onClick={handleAddNewMember} className="mt-4 md:mt-0">
          <Plus className="mr-2 h-4 w-4" /> Add Team Member
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>Manage your team profiles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {team.map((member) => (
                  <div
                    key={member.id}
                    className={`p-3 border rounded-md cursor-pointer
                      ${
                        editingMember?.id === member.id
                          ? "bg-primary/10 border-primary"
                          : "hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                    onClick={() => handleEditMember(member)}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="h-12 w-12 bg-gray-100 rounded-full overflow-hidden mr-3">
                          <img
                            src={member.photo}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{member.name}</p>
                          <p className="text-sm text-gray-500">{member.role}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteMember(member.id);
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
          {editingMember ? (
            <Card>
              <CardHeader>
                <CardTitle>Edit Team Member</CardTitle>
                <CardDescription>
                  Update profile information and social links
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="md:w-1/3 flex flex-col items-center justify-center">
                    <div className="h-40 w-40 bg-gray-100 rounded-full overflow-hidden mb-4">
                      <img
                        src={editingMember.photo}
                        alt={editingMember.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" /> Change Photo
                    </Button>
                    <Input
                      value={editingMember.photo}
                      onChange={(e) =>
                        setEditingMember({
                          ...editingMember,
                          photo: e.target.value,
                        })
                      }
                      className="mt-2 text-xs"
                      placeholder="Photo URL"
                    />
                  </div>

                  <div className="md:w-2/3 space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Full Name</label>
                      <Input
                        value={editingMember.name}
                        onChange={(e) =>
                          setEditingMember({
                            ...editingMember,
                            name: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Position/Role
                      </label>
                      <Input
                        value={editingMember.role}
                        onChange={(e) =>
                          setEditingMember({
                            ...editingMember,
                            role: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Bio</label>
                      <Textarea
                        value={editingMember.bio}
                        onChange={(e) =>
                          setEditingMember({
                            ...editingMember,
                            bio: e.target.value,
                          })
                        }
                        rows={4}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h3 className="font-semibold text-lg mb-4">Social Links</h3>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Linkedin className="h-5 w-5 text-blue-600" />
                      <Input
                        value={editingMember.social.linkedin}
                        onChange={(e) =>
                          setEditingMember({
                            ...editingMember,
                            social: {
                              ...editingMember.social,
                              linkedin: e.target.value,
                            },
                          })
                        }
                        placeholder="LinkedIn URL"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Twitter className="h-5 w-5 text-blue-400" />
                      <Input
                        value={editingMember.social.twitter}
                        onChange={(e) =>
                          setEditingMember({
                            ...editingMember,
                            social: {
                              ...editingMember.social,
                              twitter: e.target.value,
                            },
                          })
                        }
                        placeholder="Twitter URL"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Github className="h-5 w-5" />
                      <Input
                        value={editingMember.social.github}
                        onChange={(e) =>
                          setEditingMember({
                            ...editingMember,
                            social: {
                              ...editingMember.social,
                              github: e.target.value,
                            },
                          })
                        }
                        placeholder="GitHub URL"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Facebook className="h-5 w-5 text-blue-600" />
                      <Input
                        value={editingMember.social.facebook}
                        onChange={(e) =>
                          setEditingMember({
                            ...editingMember,
                            social: {
                              ...editingMember.social,
                              facebook: e.target.value,
                            },
                          })
                        }
                        placeholder="Facebook URL"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-4">
                  <Button
                    variant="outline"
                    className="mr-2"
                    onClick={() => setEditingMember(null)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleSaveMember}>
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
                  Select a Team Member to Edit
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  Click on any team member from the list to edit their profile
                </p>
                <Button onClick={handleAddNewMember}>
                  <Plus className="mr-2 h-4 w-4" /> Add Team Member
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminTeam;
