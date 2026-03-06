import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ScrollObject = ({ heroRef }) => {
  const objectRef = useRef(null);

  useEffect(() => {
    if (!objectRef.current || !heroRef.current) return;

    // Main scroll-driven animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1, // Smooth scrolling with 1 second delay
        markers: false, // Set to true for debugging
      },
    });

    // Animate the object based on scroll progress
    tl.to(objectRef.current, {
      x: "100vw", // Move horizontally across screen
      y: "-50vh", // Move up
      scale: 1.5, // Grow in size
      rotation: 360, // Full rotation
      ease: "none", // Linear progression with scroll
    });

    // Initial entrance animation
    gsap.fromTo(
      objectRef.current,
      {
        opacity: 0,
        scale: 0.5,
        y: 100,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: 1,
      },
    );

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [heroRef]);

  return (
    <div
      ref={objectRef}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 will-change-transform gpu-accelerated z-20"
    >
      {/* Replace this with your actual image */}
      <div className="relative">
        {/* Placeholder - Replace with actual image */}
        <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-3xl opacity-50 animate-pulse"></div>

          {/* Main object - Replace this div with your image */}
          <img
            src="/images/main-object.png"
            alt="Main Object"
            className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
            onError={(e) => {
              // Fallback if image doesn't exist
              e.target.style.display = "none";
              e.target.parentElement.innerHTML += `
                <div class="relative z-10 w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600 rounded-full">
                  <span class="text-6xl">🚀</span>
                </div>
              `;
            }}
          />
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-ping"></div>
          <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-pink-400 rounded-full animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};

export default ScrollObject;
