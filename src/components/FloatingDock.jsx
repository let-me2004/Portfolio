import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

function DockItem({ icon: Icon, href, mouseX }) {
  const ref = useRef(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // Calculate width for the macOS scale effect
  const widthSync = useTransform(distance, [-100, 0, 100], [48, 80, 48]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <a 
      href={href} 
      onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent('triggerLinkTransition', { detail: href }));
      }}
      className="relative group"
    >
      <motion.div
        ref={ref}
        style={{ width, height: width }}
        className="flex items-center justify-center rounded-full bg-white/5 hover:bg-white/20 border border-white/10 text-white transition-colors cursor-pointer"
      >
        <Icon className="w-1/2 h-1/2" />
      </motion.div>
    </a>
  );
}

export default function FloatingDock() {
  const mouseX = useMotionValue(Infinity);

  const links = [
    { name: 'GitHub', icon: FaGithub, href: 'https://github.com/let-me2004' },
    { name: 'LinkedIn', icon: FaLinkedin, href: 'https://www.linkedin.com/in/anukalp-singh-b734b9243/' },
    { name: 'X', icon: FaTwitter, href: 'https://x.com/anukalp2003' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://www.instagram.com/anukalppsingh/' },
  ];

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2, duration: 1, ease: 'easeOut' }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-auto"
    >
      <div 
        className="flex items-end gap-4 px-4 pb-3 pt-3 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 shadow-xl"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
      >
        {links.map((link, i) => (
          <DockItem key={i} icon={link.icon} href={link.href} mouseX={mouseX} />
        ))}
      </div>
    </motion.div>
  );
}
