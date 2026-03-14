/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import resumeData from './data/resume.json';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Splash } from './components/Splash';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Skills } from './components/Skills';
import { Education } from './components/Education';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-indigo-500/30">
      <AnimatePresence mode="wait">
        {showSplash && (
          <Splash key="splash" onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      <AnimatedBackground />

      {!showSplash && (
        <main className="relative z-10">
          <Hero data={resumeData} />
          <Achievements data={resumeData.achievements} />
          <Experience data={resumeData.experience} />
          <Skills data={resumeData.skills} />
          <Education 
            education={resumeData.education} 
            certifications={resumeData.certifications} 
            awards={resumeData.awards} 
          />
          
          <footer className="py-8 text-center text-white/40 font-mono text-sm border-t border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md">
            <p>© {new Date().getFullYear()} {resumeData.basics.name}. All rights reserved.</p>
          </footer>
        </main>
      )}
    </div>
  );
}
