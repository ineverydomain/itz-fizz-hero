import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Stats = () => {
  const statsRef = useRef([]);

  const statsData = [
    { value: "98%", label: "Customer Satisfaction", icon: "⭐" },
    { value: "250K+", label: "Active Users", icon: "👥" },
    { value: "50+", label: "Countries Served", icon: "🌍" },
    { value: "24/7", label: "Support Available", icon: "💬" },
  ];

  useEffect(() => {
    // Staggered animation for stats
    gsap.fromTo(
      statsRef.current,
      {
        opacity: 0,
        y: 50,
        scale: 0.8,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.5,
      },
    );
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-6xl mx-auto px-4">
      {statsData.map((stat, index) => (
        <div
          key={index}
          ref={(el) => (statsRef.current[index] = el)}
          className="glass-effect rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300 will-change-transform"
        >
          <div className="text-4xl mb-3">{stat.icon}</div>
          <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
            {stat.value}
          </div>
          <div className="text-sm md:text-base text-gray-400 font-medium">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Stats;
