import { useEffect, useRef } from "react";

const ThreeScene = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // This is a placeholder for the Three.js implementation
    // In a real implementation, we would load Three.js and create a scene here
    const container = containerRef.current;
    if (!container) return;

    // For now, let's create a simple animated background with CSS
    const createParticle = () => {
      const particle = document.createElement("div");
      particle.className =
        "absolute w-2 h-2 rounded-full bg-primary/20 dark:bg-primary/30";

      // Random position
      const top = Math.random() * 100;
      const left = Math.random() * 100;
      particle.style.top = `${top}%`;
      particle.style.left = `${left}%`;

      // Random size
      const size = Math.random() * 10 + 5;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;

      // Random opacity
      const opacity = Math.random() * 0.5 + 0.1;
      particle.style.opacity = opacity.toString();

      // Animation duration and delay
      const duration = Math.random() * 20 + 10;
      const delay = Math.random() * 5;
      particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;

      container.appendChild(particle);

      // Remove particle after some time to prevent memory issues
      setTimeout(() => {
        if (container.contains(particle)) {
          container.removeChild(particle);
        }
      }, duration * 1000 + delay * 1000);
    };

    // Create initial particles
    for (let i = 0; i < 20; i++) {
      createParticle();
    }

    // Create new particles periodically
    const interval = setInterval(() => {
      createParticle();
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {/* Three.js scene will be rendered here */}
      {/* For now, we'll use CSS particles as a placeholder */}
    </div>
  );
};

export default ThreeScene;
