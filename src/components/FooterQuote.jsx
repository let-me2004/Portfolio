import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

const FooterQuote = () => {
  const containerRef = useRef(null);
  
  const quote = "He who cannot find the way to his ideal, lives more frivolously and shamelessly than the man without an ideal.";
  const words = quote.split(" ");

  useGSAP(() => {
    // 3D Flip + Blur + Y-offset scrub animation
    gsap.from('.quote-word', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 95%',
        end: 'center 40%',
        scrub: 1.5,
      },
      y: 100,
      rotateX: -80,
      opacity: 0,
      filter: 'blur(15px)',
      stagger: 0.2,
      transformOrigin: 'top',
      ease: 'power2.out',
    });
    
    // Author fades in at the very end of the scrub
    gsap.from('.quote-author', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'center 50%',
        end: 'bottom 40%',
        scrub: 1,
      },
      opacity: 0,
      y: 20,
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="w-full bg-[#111] py-32 px-6 md:px-12 relative z-20" style={{ perspective: "1000px" }}>
      <div className="max-w-6xl mx-auto text-center flex flex-col items-center">
        <h3 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.9] text-white flex flex-wrap justify-center gap-x-4 md:gap-x-6 gap-y-2 md:gap-y-4">
          {words.map((word, i) => (
            <span key={i} className="quote-word inline-block will-change-[transform,opacity,filter]">
              {word}
            </span>
          ))}
        </h3>
        <p className="quote-author mt-16 text-gray-500 tracking-widest uppercase text-sm font-bold">
          &mdash; Friedrich Nietzsche
        </p>
      </div>
    </div>
  );
};

export default FooterQuote;
