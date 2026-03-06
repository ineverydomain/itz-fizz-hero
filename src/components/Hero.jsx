import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Stats from "./Stats";
import ScrollObject from "./ScrollObject";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    // Split headline into individual letters for animation
    const headline = headlineRef.current;
    if (!headline) return;

    const text = headline.innerText;
    headline.innerHTML = text
      .split("")
      .map(
        (char, i) =>
          `<span class="inline-block letter" data-index="${i}">${
            char === " " ? "&nbsp;" : char
          }</span>`,
      )
      .join("");

    const letters = headline.querySelectorAll(".letter");

    // Staggered letter animation
    gsap.fromTo(
      letters,
      {
        opacity: 0,
        y: 50,
        rotationX: -90,
      },
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 1.5,
        stagger: 0.05,
        ease: "power4.out",
      },
    );

    // Parallax effect for background elements
    const parallaxElements =
      heroRef.current.querySelectorAll(".parallax-element");
    parallaxElements.forEach((element, index) => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: 100 * (index + 1),
        opacity: 0.5,
        ease: "none",
      });
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[200vh] overflow-hidden bg-gradient-to-b from-gray-900 via-purple-900/20 to-black"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className="parallax-element absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
        <div className="parallax-element absolute top-40 right-20 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20"></div>
        <div className="parallax-element absolute bottom-40 left-1/3 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-20"></div>

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
      </div>

      {/* Main content container - sticky for scroll effect */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-4">
        {/* Hero headline */}
        <h1
          ref={headlineRef}
          className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-display font-bold text-center mb-16 tracking-[0.2em] md:tracking-[0.3em] perspective-1000"
          style={{
            textShadow: "0 0 40px rgba(147, 51, 234, 0.5)",
            letterSpacing: "0.3em",
          }}
        >
          WELCOME ITZFIZZ
        </h1>

        {/* Stats section */}
        <div className="relative z-10 w-full mb-20">
          <Stats />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce z-30">
          <span className="text-sm text-gray-400 font-medium">
            Scroll to explore
          </span>
          <svg
            className="w-6 h-6 text-gray-400"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>

        {/* Animated scroll object */}
        <ScrollObject heroRef={heroRef} />
      </div>

      {/* Additional content to enable scrolling */}
      <div className="relative h-screen"></div>
    </section>
  );
};

export default Hero;
