import { CheckCircle2 } from "lucide-react";

const About = () => {
  const values = [
    {
      title: "Innovation",
      description:
        "We constantly explore new technologies and methodologies to deliver cutting-edge solutions.",
    },
    {
      title: "Excellence",
      description:
        "We are committed to delivering high-quality work that exceeds client expectations.",
    },
    {
      title: "Integrity",
      description:
        "We conduct our business with honesty, transparency, and strong moral principles.",
    },
    {
      title: "Collaboration",
      description:
        "We believe in the power of teamwork and partnership with our clients.",
    },
  ];

  const milestones = [
    {
      year: 2008,
      title: "Company Founded",
      description: "Started with a small team of 5 developers.",
    },
    {
      year: 2012,
      title: "First Major Client",
      description: "Secured our first enterprise client and expanded the team.",
    },
    {
      year: 2016,
      title: "International Expansion",
      description:
        "Opened offices in multiple countries and grew to 50+ employees.",
    },
    {
      year: 2020,
      title: "Digital Transformation",
      description: "Pivoted to remote-first and expanded service offerings.",
    },
    {
      year: 2023,
      title: "Innovation Hub",
      description: "Launched innovation lab to explore emerging technologies.",
    },
  ];

  return (
    <section id="about" className="py-24">
      <div className="section-container">
        <div className="text-center mb-16 animate-fade-in">
          <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
            About Us
          </span>
          <h2 className="heading-lg mt-4 mb-6">Our Story & Vision</h2>
          <p className="body-md max-w-3xl mx-auto">
            We're a team of passionate technologists dedicated to helping
            businesses harness the power of technology.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="heading-md mb-6">Who We Are</h3>
            <p className="body-md mb-6">
              Founded in 2008, VersatileIT has grown from a small startup to a
              leading IT solutions provider serving clients worldwide. Our team
              combines technical expertise with business acumen to deliver
              solutions that drive real results.
            </p>
            <p className="body-md mb-8">
              We believe that technology should empower businesses, not
              complicate them. That's why we focus on creating intuitive,
              scalable solutions that address real business challenges and
              create lasting value.
            </p>

            <div className="space-y-4">
              <h3 className="heading-md mb-6">Our Core Values</h3>
              {values.map((value, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{value.title}</h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="heading-md mb-6">Our Journey</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />

              {/* Timeline items */}
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className="relative pl-12 animate-fade-in"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {milestone.year}
                      </span>
                    </div>

                    <div className="p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md">
                      <h4 className="font-bold text-lg mb-2">
                        {milestone.title}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
