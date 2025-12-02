import { useState, useEffect } from "react";
import { ExternalLink, Github } from "lucide-react";

// Import project type from admin portfolio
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

// Initial projects from AdminPortfolio component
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

const Portfolio = () => {
  const [filter, setFilter] = useState("all");
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [projects, setProjects] = useState<Project[]>(initialProjects);

  // Categories mapping
  const categoryMapping: Record<string, string> = {
    "Web Development": "web",
    "Mobile Development": "mobile",
    "Software Development": "software",
    "Cloud Solutions": "web",
    "UI/UX Design": "web",
    "Data Analytics": "software",
  };

  // Get projects from localStorage (where admin saves data)
  useEffect(() => {
    const storedProjects = localStorage.getItem("portfolio-projects");
    if (storedProjects) {
      setProjects(JSON.parse(storedProjects));
    }
  }, []);

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "web", name: "Web Applications" },
    { id: "mobile", name: "Mobile Apps" },
    { id: "software", name: "Software Solutions" },
  ];

  const filteredProjects = projects.filter(
    (project) =>
      filter === "all" || categoryMapping[project.category] === filter
  );

  return (
    <section id="portfolio" className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="section-container">
        <div className="text-center mb-16 animate-fade-in">
          <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            Our Portfolio
          </span>
          <h2 className="heading-lg mt-4 mb-6">Featured Projects</h2>
          <p className="body-md max-w-3xl mx-auto">
            Explore our diverse portfolio of projects that showcase our
            expertise and commitment to excellence.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-2 rounded-full transition-all ${
                filter === category.id
                  ? "bg-primary text-white"
                  : "bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover transition-transform duration-500 hover:scale-105"
                />
                <div
                  className={`absolute inset-0 bg-primary/80 flex items-center justify-center transition-opacity duration-300 ${
                    activeProject === project.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="flex gap-4">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        className="p-2 rounded-full bg-white text-primary hover:bg-gray-100"
                        aria-label="View GitHub repository"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-5 w-5" />
                      </a>
                    )}
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        className="p-2 rounded-full bg-white text-primary hover:bg-gray-100"
                        aria-label="View live project"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-xl mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {project.description}
                </p>

                {project.links.case_study ? (
                  <a
                    href={project.links.case_study}
                    className="text-primary font-medium flex items-center gap-2 hover:gap-3 transition-all"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Case Study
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
                  </a>
                ) : project.links.live ? (
                  <a
                    href={project.links.live}
                    className="text-primary font-medium flex items-center gap-2 hover:gap-3 transition-all"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project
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
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
