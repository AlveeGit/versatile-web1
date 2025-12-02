import { ArrowDownCircle } from "lucide-react";
import ThreeScene from "./ui/ThreeScene";
import { useState, useEffect } from "react";

const Hero = () => {
  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    {
      title: "Custom Software Development",
      description:
        "Tailor-made solutions designed to address your unique business challenges.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
      ),
      color: "bg-primary",
    },
    {
      title: "Web Application Development",
      description:
        "Responsive, intuitive web applications that deliver exceptional user experience.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
      color: "bg-blue-400",
    },
    {
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications that engage users and drive growth.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      ),
      color: "bg-indigo-500",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % cards.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [cards.length]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden"
    >
      {/* Background 3D Scene */}
      <ThreeScene />

      <div className="section-container z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="mb-6">
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                Innovative IT Solutions
              </span>
            </div>
            <h1 className="heading-xl mb-6 font-display">
              Transforming Ideas into{" "}
              <span className="text-gradient">Digital Reality</span>
            </h1>
            <p className="body-lg mb-8 max-w-xl">
              We build cutting-edge software solutions that help businesses
              scale, innovate, and thrive in the digital landscape.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary">
                Start Your Project
              </a>
              <a
                href="#services"
                className="px-6 py-3 rounded-full border border-gray-300 dark:border-gray-700 font-medium transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                Explore Services
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">250+</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Projects Completed
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">120+</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Happy Clients
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">15+</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Years Experience
                </p>
              </div>
            </div>
          </div>

          <div className="relative lg:block hidden">
            <div className="relative h-[500px] w-full perspective-1000">
              <div className="card-carousel relative h-full w-full preserve-3d transition-all duration-500">
                {cards.map((card, index) => (
                  <div
                    key={index}
                    className={`absolute top-0 left-0 right-0 flex items-center justify-center transition-all duration-1000 ease-in-out transform-style-3d 
                      ${
                        index === activeCard
                          ? "z-10 opacity-100 scale-100 rotate-y-0"
                          : "opacity-0 scale-90 -rotate-y-180 -z-10"
                      }`}
                    style={{
                      transformStyle: "preserve-3d",
                      transform: `rotateY(${
                        (index - activeCard) * 120
                      }deg) translateZ(${
                        index === activeCard ? "100px" : "0px"
                      })`,
                      transition: "all 1s cubic-bezier(0.65, 0, 0.35, 1)",
                    }}
                  >
                    <div className="glass dark:glass-dark p-8 rounded-2xl max-w-md w-full">
                      <div
                        className={`w-16 h-16 rounded-full ${card.color} flex items-center justify-center mb-4`}
                      >
                        {card.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {card.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Card navigation dots */}
            <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {cards.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveCard(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeCard
                      ? "bg-primary scale-125"
                      : "bg-gray-300 dark:bg-gray-700"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a
            href="#services"
            className="flex flex-col items-center text-gray-500 hover:text-primary"
          >
            <span className="text-sm mb-2">Scroll Down</span>
            <ArrowDownCircle size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
