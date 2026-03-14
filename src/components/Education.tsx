import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

interface EducationProps {
  education: any[];
  certifications: string[];
  awards: string[];
}

export const Education: React.FC<EducationProps> = ({ education, certifications, awards }) => {
  return (
    <section id="education" className="relative py-24 px-6 sm:px-12 lg:px-24 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-4">
            Education & Credentials
          </h2>
          <div className="w-24 h-1 bg-indigo-500 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Education Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                <GraduationCap className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Academic Background</h3>
            </div>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-8 before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-indigo-500 before:rounded-full after:absolute after:left-[3px] after:top-4 after:bottom-[-24px] after:w-[2px] after:bg-white/10 last:after:hidden"
                >
                  <h4 className="text-xl font-bold text-white mb-1">{edu.degree}</h4>
                  <div className="text-indigo-300 font-semibold mb-2">{edu.institution}</div>
                  <div className="text-sm font-mono text-white/50">{edu.dates}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications & Awards Column */}
          <div className="space-y-12">
            {certifications.length > 0 && (
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                    <BookOpen className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">Certifications</h3>
                </div>
                
                <div className="space-y-4">
                  {certifications.map((cert, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-4 p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                    >
                      <div className="mt-1 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />
                      <span className="text-white/80 leading-relaxed">{cert}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {awards.length > 0 && (
              <div className="space-y-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                    <Award className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">Honors & Awards</h3>
                </div>
                
                <div className="space-y-4">
                  {awards.map((award, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-4 p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                    >
                      <div className="mt-1 w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />
                      <span className="text-white/80 leading-relaxed">{award}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
