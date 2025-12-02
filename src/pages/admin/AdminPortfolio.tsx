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
  Upload,
  Edit,
  Link as LinkIcon,
  Globe,
  Github,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

// Mock portfolio data
const initialProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    description:
      "A full-featured e-commerce platform with payment integration, inventory management, and analytics dashboard.",
    image: "https://placehold.co/600x400?text=E-Commerce",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    links: {
      live: "https://example.com/ecommerce",
      github: "https://github.com/example/ecommerce",
      case_study: "https://example.com/case-study/ecommerce",
    },
  },
  {
    id: 2,
    title: "Healthcare Mobile App",
    category: "Mobile Development",
    description:
      "A mobile application for healthcare providers to manage patient records, appointments, and communications.",
    image: "https://placehold.co/600x400?text=Healthcare+App",
    technologies: ["React Native", "Firebase", "Redux", "Express"],
    links: {
      live: "https://example.com/healthcare-app",
      github: "https://github.com/example/healthcare-app",
      case_study: "https://example.com/case-study/healthcare-app",
    },
  },
];

const categoryOptions = [
  "Web Development",
  "Mobile Development",
  "Software Development",
  "Cloud Solutions",
  "UI/UX Design",
  "Data Analytics",
];

interface ProjectLinks {
  live: string;
  github: string;
  case_study: string;
}

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  links: ProjectLinks;
}

const AdminPortfolio = () => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [newTechnology, setNewTechnology] = useState("");
  const { toast } = useToast();

  // Load projects from localStorage on component mount
  useEffect(() => {
    const storedProjects = localStorage.getItem("portfolio-projects");
    if (storedProjects) {
      setProjects(JSON.parse(storedProjects));
    }
  }, []);

  // Save projects to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("portfolio-projects", JSON.stringify(projects));
  }, [projects]);

  const handleEditProject = (project: Project) => {
    setEditingProject({ ...project });
  };

  const handleSaveProject = () => {
    if (!editingProject) return;

    const updatedProjects = projects.map((project) =>
      project.id === editingProject.id ? editingProject : project
    );

    setProjects(updatedProjects);
    setEditingProject(null);

    toast({
      title: "Project updated",
      description: `${editingProject.title} has been updated successfully.`,
    });
  };

  const handleAddNewProject = () => {
    const newProject: Project = {
      id: Date.now(),
      title: "New Project",
      category: "Web Development",
      description: "",
      image: "https://placehold.co/600x400?text=New+Project",
      technologies: ["React"],
      links: {
        live: "",
        github: "",
        case_study: "",
      },
    };

    setProjects([...projects, newProject]);
    setEditingProject(newProject);

    toast({
      title: "New project added",
      description: "Edit the project details.",
    });
  };

  const handleDeleteProject = (id: number) => {
    setProjects(projects.filter((project) => project.id !== id));
    if (editingProject?.id === id) {
      setEditingProject(null);
    }

    toast({
      title: "Project deleted",
      description: "The project has been removed.",
      variant: "destructive",
    });
  };

  const handleAddTechnology = () => {
    if (!editingProject || !newTechnology.trim()) return;

    setEditingProject({
      ...editingProject,
      technologies: [...editingProject.technologies, newTechnology.trim()],
    });

    setNewTechnology("");
  };

  const handleRemoveTechnology = (index: number) => {
    if (!editingProject) return;

    const updatedTechnologies = [...editingProject.technologies];
    updatedTechnologies.splice(index, 1);

    setEditingProject({
      ...editingProject,
      technologies: updatedTechnologies,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-bold tracking-tight font-display">
          Portfolio Management
        </h2>
        <Button onClick={handleAddNewProject} className="mt-4 md:mt-0">
          <Plus className="mr-2 h-4 w-4" /> Add New Project
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Projects List</CardTitle>
              <CardDescription>Manage your portfolio projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className={`p-3 border rounded-md cursor-pointer
                      ${
                        editingProject?.id === project.id
                          ? "bg-primary/10 border-primary"
                          : "hover:bg-gray-50 dark:hover:bg-gray-800"
                      }`}
                    onClick={() => handleEditProject(project)}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-start">
                        <div className="h-14 w-14 bg-gray-100 rounded-md overflow-hidden mr-3 flex-shrink-0">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{project.title}</p>
                          <p className="text-sm text-gray-500">
                            {project.category}
                          </p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {project.technologies
                              .slice(0, 2)
                              .map((tech, index) => (
                                <span
                                  key={index}
                                  className="text-xs bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded"
                                >
                                  {tech}
                                </span>
                              ))}
                            {project.technologies.length > 2 && (
                              <span className="text-xs bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded">
                                +{project.technologies.length - 2}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteProject(project.id);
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
          {editingProject ? (
            <Card>
              <CardHeader>
                <CardTitle>Edit Project</CardTitle>
                <CardDescription>
                  Update project details and links
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Project Title</label>
                  <Input
                    value={editingProject.title}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        title: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <select
                    value={editingProject.category}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value,
                      })
                    }
                    className="w-full p-2 border rounded-md"
                  >
                    {categoryOptions.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea
                    value={editingProject.description}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        description: e.target.value,
                      })
                    }
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Image</label>
                  <div className="flex items-center space-x-2">
                    <Input
                      value={editingProject.image}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          image: e.target.value,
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
                      src={editingProject.image}
                      alt={editingProject.title}
                      className="max-h-40 object-contain"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Technologies</label>
                  <div className="flex flex-wrap gap-2 p-3 border rounded-md min-h-12">
                    {editingProject.technologies.map((tech, index) => (
                      <div
                        key={index}
                        className="flex items-center bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded"
                      >
                        <span>{tech}</span>
                        <button
                          onClick={() => handleRemoveTechnology(index)}
                          className="ml-1 text-gray-500 hover:text-red-500"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center space-x-2 mt-2">
                    <Input
                      placeholder="Add technology (e.g., React, Node.js)"
                      value={newTechnology}
                      onChange={(e) => setNewTechnology(e.target.value)}
                    />
                    <Button onClick={handleAddTechnology}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h3 className="font-semibold text-lg mb-4">Project Links</h3>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Globe className="h-5 w-5 text-blue-500" />
                      <Input
                        value={editingProject.links.live}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            links: {
                              ...editingProject.links,
                              live: e.target.value,
                            },
                          })
                        }
                        placeholder="Live Demo URL"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Github className="h-5 w-5" />
                      <Input
                        value={editingProject.links.github}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            links: {
                              ...editingProject.links,
                              github: e.target.value,
                            },
                          })
                        }
                        placeholder="GitHub Repository URL"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <LinkIcon className="h-5 w-5 text-green-500" />
                      <Input
                        value={editingProject.links.case_study}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            links: {
                              ...editingProject.links,
                              case_study: e.target.value,
                            },
                          })
                        }
                        placeholder="Case Study URL"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-4">
                  <Button
                    variant="outline"
                    className="mr-2"
                    onClick={() => setEditingProject(null)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleSaveProject}>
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
                  Select a Project to Edit
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  Click on any project from the list to edit details
                </p>
                <Button onClick={handleAddNewProject}>
                  <Plus className="mr-2 h-4 w-4" /> Add New Project
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPortfolio;
