import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useAnimation } from 'motion/react';
import { 
  Smartphone, 
  Flame, 
  GraduationCap, 
  Zap, 
  Lightbulb, 
  Droplets, 
  Wifi, 
  ShieldCheck,
  Plus
} from 'lucide-react';

const services = [
  { id: 'recharge', name: 'Mobile', icon: Smartphone, color: 'bg-blue-500' },
  { id: 'gas', name: 'Gas', icon: Flame, color: 'bg-orange-500' },
  { id: 'tuition', name: 'Tuition', icon: GraduationCap, color: 'bg-purple-500' },
  { id: 'topup', name: 'Top-up', icon: Zap, color: 'bg-yellow-500' },
  { id: 'electricity', name: 'Electric', icon: Lightbulb, color: 'bg-amber-500' },
  { id: 'water', name: 'Water', icon: Droplets, color: 'bg-cyan-500' },
  { id: 'internet', name: 'Internet', icon: Wifi, color: 'bg-indigo-500' },
  { id: 'insurance', name: 'Insurance', icon: ShieldCheck, color: 'bg-rose-500' },
];

interface ServicesGridProps {
  onServiceSelect?: (id: string) => void;
}

export function ServicesGrid({ onServiceSelect }: ServicesGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  // Listen for banner slide changes for cinematic "balancing move"
  useEffect(() => {
    const handleSlideChange = () => {
      // Sophisticated 3D "balancing" wobble
      controls.start({
        rotateX: [0, -5, 5, -2, 2, 0],
        rotateY: [0, 5, -5, 2, -2, 0],
        transition: { duration: 1.5, ease: "easeInOut" }
      });
    };

    window.addEventListener('banner-slide-change', handleSlideChange);
    return () => window.removeEventListener('banner-slide-change', handleSlideChange);
  }, [controls]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: "1500px" }}>
      <motion.div
        ref={containerRef}
        animate={controls}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ 
          rotateX: rotateX as any, 
          rotateY: rotateY as any, 
          transformStyle: "preserve-3d" 
        }}
        className="glass-card p-8 rounded-[2.5rem] space-y-6 relative group/grid shadow-xl shadow-slate-200/50"
      >
        <div className="flex items-center justify-between" style={{ transform: "translateZ(60px)" }}>
          <h2 className="text-2xl font-black tracking-tight text-slate-800">Our Services</h2>
          <button className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
            View All
            <Plus className="w-3 h-3" />
          </button>
        </div>
        
        <div className="grid grid-cols-4 gap-6" style={{ transform: "translateZ(40px)" }}>
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              onClick={() => onServiceSelect?.(service.id)}
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ 
                delay: index * 0.05,
                type: "spring",
                stiffness: 260,
                damping: 20 
              }}
              whileHover={{ y: -8, scale: 1.1, translateZ: "20px" }}
              className="flex flex-col items-center space-y-3 group cursor-pointer active-press"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                className={`w-16 h-16 ${service.color} rounded-[1.25rem] flex items-center justify-center text-white shadow-lg group-hover:shadow-2xl transition-all border-4 border-white`}
              >
                <service.icon className="w-8 h-8" />
              </motion.div>
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-500 group-hover:text-primary transition-colors">
                {service.name}
              </span>
            </motion.div>
          ))}
          
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: services.length * 0.05 }}
            whileHover={{ y: -8, scale: 1.1 }}
            className="flex flex-col items-center space-y-3 group cursor-pointer"
          >
            <div className="w-16 h-16 bg-slate-50 rounded-[1.25rem] flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 group-hover:bg-slate-100 group-hover:border-primary/50 transition-all border-4">
              <Plus className="w-8 h-8" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
              More
            </span>
          </motion.div>
        </div>

        {/* Cinematic Background Glow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/5 opacity-0 group-hover/grid:opacity-100 transition-opacity rounded-[2.5rem] pointer-events-none" />
        
        {/* Subtle Ambient Move */}
        <motion.div
          animate={{
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary/20 blur-[120px] rounded-full pointer-events-none"
        />
      </motion.div>
    </div>
  );
}
