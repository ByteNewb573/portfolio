/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import axios from 'axios';
import {
  Atom,
  Database,
  Cpu,
  Palette,
  FileCode2,
  Wind,
  Network,
  MailCheck,
  Rows4,
  Zap,
  GitBranch,
  Container,
  Cloud,
  Layers,
  Loader2,
  AlertCircle,
  Code2,
  Terminal,
  Monitor
} from 'lucide-react';
import { Skill } from '../types';

// Safe mapping of icon names from database to Lucide elements
const getSkillIcon = (name: string) => {
  switch (name) {
    case 'Atom': return <Atom className="w-5 h-5" />;
    case 'Database': return <Database className="w-5 h-5" />;
    case 'Cpu': return <Cpu className="w-5 h-5" />;
    case 'Palette': return <Palette className="w-5 h-5" />;
    case 'FileCode2': return <FileCode2 className="w-5 h-5" />;
    case 'Wind': return <Wind className="w-5 h-5" />;
    case 'Network': return <Network className="w-5 h-5" />;
    case 'MailCheck': return <MailCheck className="w-5 h-5" />;
    case 'Rows4': return <Rows4 className="w-5 h-5" />;
    case 'Zap': return <Zap className="w-5 h-5" />;
    case 'GitBranch': return <GitBranch className="w-5 h-5" />;
    case 'Container': return <Container className="w-5 h-5" />;
    case 'Cloud': return <Cloud className="w-5 h-5" />;
    case 'Code2': return <Code2 className="w-5 h-5" />;
    case 'Terminal': return <Terminal className="w-5 h-5" />;
    case 'Monitor': return <Monitor className="w-5 h-5" />;
    default: return <Layers className="w-5 h-5" />;
  }
};

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get('/api/skills');
        if (response.data && response.data.success) {
          setSkills(response.data.data);
        } else {
          setError('Failed to load skills list.');
        }
      } catch (err: any) {
        console.error('Error fetching skills:', err);
        setError('Connection error: could not fetch technical skills.');
      } finally {
        setLoading(false);
      }
    };
    fetchSkills();
  }, []);

  // Categories setup
  const categories = ['Languages', 'Frontend', 'Backend', 'Database', 'Tools', 'Operating Systems'] as const;

  const getSkillsByCategory = (cat: typeof categories[number]) => {
    return skills.filter(skill => skill.category === cat);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4" id="skills-loading">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        <p className="text-slate-400 text-sm">Querying skills portfolio catalog...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center max-w-md mx-auto space-y-4" id="skills-error">
        <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-200">Catalog Loading Failed</h3>
        <p className="text-slate-400 text-sm">{error}</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="py-12 space-y-12 text-left"
      id="skills-page-container"
    >
      {/* Page Title */}
      <div className="space-y-2">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-50">Technical Expertise</h2>
        <p className="text-slate-400 text-sm max-w-lg">
          My primary stack of software development skills, tools, and technical proficiency levels.
        </p>
        <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mt-2" />
      </div>

      {/* Grid containing 4 categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((category, catIndex) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: catIndex * 0.1, duration: 0.4 }}
            key={category}
            className="p-6 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800/80 hover:border-slate-700/60 transition-all duration-300 shadow-xl flex flex-col justify-start"
          >
            {/* Category title */}
            <h3 className="text-xl font-bold text-slate-200 mb-6 flex items-center gap-2.5">
              <span className="w-1.5 h-6 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full" />
              {category}
            </h3>

            {/* Skills items */}
            <div className="space-y-5 flex-1">
              {getSkillsByCategory(category).map((skill, index) => (
                <div key={skill.id || index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2.5 text-slate-300 font-medium">
                      <div className="p-1.5 bg-slate-950/80 text-blue-400 border border-slate-800 rounded-lg">
                        {getSkillIcon(skill.iconName)}
                      </div>
                      <span className="text-sm sm:text-base">{skill.name}</span>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-cyan-400">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Glassmorphic progress track */}
                  <div className="h-2 w-full bg-slate-950/80 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: catIndex * 0.1 + index * 0.05, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.4)]"
                    />
                  </div>
                </div>
              ))}
              {getSkillsByCategory(category).length === 0 && (
                <p className="text-slate-500 text-xs italic">No skills registered in this category.</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
