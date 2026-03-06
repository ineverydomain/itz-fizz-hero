import React from "react";
import Hero from "./components/Hero";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Hero />

      {/* Additional sections for demo purposes */}
      <section className="min-h-screen bg-black flex items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient">
            Scroll-Driven Innovation
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            Experience the next generation of web animations powered by GSAP
            ScrollTrigger. Every movement is precisely mapped to your scroll
            position, creating a seamless and immersive user experience.
          </p>
        </div>
      </section>

      <section className="min-h-screen bg-gradient-to-b from-black to-purple-900/20 flex items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Built for Performance
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed mb-8">
            All animations utilize GPU-accelerated transform properties to
            maintain buttery-smooth 60fps performance across all devices.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-effect rounded-xl p-6">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
              <p className="text-gray-400">Optimized for speed</p>
            </div>
            <div className="glass-effect rounded-xl p-6">
              <div className="text-3xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-2">Fully Responsive</h3>
              <p className="text-gray-400">Works on all devices</p>
            </div>
            <div className="glass-effect rounded-xl p-6">
              <div className="text-3xl mb-4">🎨</div>
              <h3 className="text-xl font-bold mb-2">Customizable</h3>
              <p className="text-gray-400">Easy to adapt</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black py-12 text-center border-t border-gray-800">
        <p className="text-gray-500">
          Built with React, GSAP, and Tailwind CSS
        </p>
        <p className="text-gray-600 mt-2 text-sm">
          © 2024 ItzFizz. Powered by Antigravity Pipeline.
        </p>
      </footer>
    </div>
  );
}

export default App;
