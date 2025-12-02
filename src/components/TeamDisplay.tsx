import { useEffect, useState } from "react";
import { Facebook, Twitter, Linkedin, Github } from "lucide-react";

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

// Fallback team members if none in localStorage
const fallbackTeam = [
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

export function TeamDisplay() {
  const [team, setTeam] = useState<TeamMember[]>(fallbackTeam);

  // Load team data from localStorage
  useEffect(() => {
    const storedTeam = localStorage.getItem("team-data");
    if (storedTeam) {
      try {
        setTeam(JSON.parse(storedTeam));
      } catch (error) {
        console.error("Error parsing team data:", error);
      }
    }
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {team.map((member) => (
        <div
          key={member.id}
          className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        >
          <div className="p-6">
            <div className="flex justify-center mb-6">
              <div className="h-40 w-40 bg-gray-100 rounded-full overflow-hidden">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="text-center">
              <h3 className="font-bold text-xl mb-1">{member.name}</h3>
              <p className="text-primary font-medium mb-4">{member.role}</p>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {member.bio}
              </p>

              <div className="flex justify-center space-x-4">
                {member.social.linkedin && (
                  <a
                    href={member.social.linkedin}
                    className="text-gray-500 hover:text-blue-600"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                )}
                {member.social.twitter && (
                  <a
                    href={member.social.twitter}
                    className="text-gray-500 hover:text-blue-400"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                )}
                {member.social.github && (
                  <a
                    href={member.social.github}
                    className="text-gray-500 hover:text-gray-800"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                )}
                {member.social.facebook && (
                  <a
                    href={member.social.facebook}
                    className="text-gray-500 hover:text-blue-600"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TeamDisplay;
