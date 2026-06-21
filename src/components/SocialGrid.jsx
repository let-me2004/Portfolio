import React from 'react';

const SocialBlock = ({ name, href, gradient }) => {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noreferrer" 
      className="group relative flex items-center justify-center py-24 px-8 overflow-hidden transition-all duration-500 bg-[#111]"
    >
      {/* Subtle Glowing Gradient Reveal on Hover */}
      <div 
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${gradient}`}
      ></div>
      
      {/* Text & Arrow */}
      <div className="relative z-10 flex items-center gap-2 md:gap-6 transform transition-transform duration-500 group-hover:scale-105">
        <h3 className="text-5xl md:text-7xl lg:text-[7vw] font-black uppercase tracking-tighter text-white/30 group-hover:text-white transition-colors duration-500">
          {name}
        </h3>
        
        {/* Arrow shoots out dynamically */}
        <span className="text-4xl md:text-6xl lg:text-[6vw] font-black text-white opacity-0 -translate-x-12 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1)">
          ↗
        </span>
      </div>
    </a>
  );
};

export default function SocialGrid() {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border-y border-white/10 mt-24">
      <SocialBlock 
        name="GitHub" 
        href="https://github.com/anukalp" 
        gradient="from-gray-600/20 via-gray-800/20 to-transparent" 
      />
      <SocialBlock 
        name="LinkedIn" 
        href="https://linkedin.com/in/anukalp" 
        gradient="from-blue-500/20 via-blue-900/20 to-transparent" 
      />
      <SocialBlock 
        name="X" 
        href="https://twitter.com/anukalp" 
        gradient="from-gray-500/20 via-gray-700/20 to-transparent" 
      />
      <SocialBlock 
        name="Instagram" 
        href="https://instagram.com/anukalp" 
        gradient="from-pink-500/20 via-purple-900/20 to-transparent" 
      />
    </div>
  );
}
