import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useAnimation } from 'motion/react';
import { Trophy, TrendingUp, Zap, Target, Award } from 'lucide-react';

interface AchievementsProps {
  data: any[];
}

const Counter: React.FC<{ value: number; suffix: string; duration?: number }> = ({ value, suffix, duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = value / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-mono font-bold">
      {count}{suffix}
    </span>
  );
};

export const Achievements: React.FC<AchievementsProps> = ({ data }) => {
  const icons = [TrendingUp, Target, Zap, Trophy, Award];

  return (
    <section id="achievements" className="relative py-24 px-6 sm:px-12 lg:px-24 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-4">
            Impact & Achievements
          </h2>
          <div className="w-24 h-1 bg-indigo-500 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((achievement, index) => {
            const Icon = icons[index % icons.length];
            const numberMatch = achievement.title.match(/(\d+)(.*)/);
            const num = numberMatch ? parseInt(numberMatch[1], 10) : 0;
            const suffix = numberMatch ? numberMatch[2] : achievement.title;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative p-8 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center mb-6 border border-indigo-500/30 group-hover:border-indigo-400/50 transition-colors">
                    <Icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  
                  <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tighter">
                    {num > 0 ? (
                      <Counter value={num} suffix={suffix} />
                    ) : (
                      achievement.title
                    )}
                  </h3>
                  
                  <div className="text-sm font-mono text-indigo-300 mb-4 uppercase tracking-wider font-semibold">
                    {achievement.subtitle}
                  </div>
                  
                  <p className="text-white/60 leading-relaxed mt-auto">
                    {achievement.context}
                  </p>
                </div>
                
                <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-indigo-500/20 blur-[64px] rounded-full group-hover:bg-indigo-400/30 transition-colors duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
