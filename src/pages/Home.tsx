/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, Mail, ArrowRight, Download } from 'lucide-react';
import { UserProfile } from '../types';

interface HomeProps {
  profile: UserProfile;
}

export default function Home({ profile }: HomeProps) {
  const [typedText, setTypedText] = useState('');
  const roles = [
    'Full Stack Web Developer',
    'Creative UI/UX Designer',
    'Open Source Contributor',
    'Problem Solver'
  ];
  
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriting state machine
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentRole = roles[roleIndex];
    
    const tick = () => {
      if (!isDeleting) {
        setTypedText(currentRole.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
        
        if (charIndex >= currentRole.length - 1) {
          // Pause at full word
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        setTypedText(currentRole.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
        
        if (charIndex <= 1) {
          setIsDeleting(false);
          setRoleIndex(prev => (prev + 1) % roles.length);
          setCharIndex(0);
          return;
        }
      }
    };

    const speed = isDeleting ? 40 : 80;
    timer = setTimeout(tick, speed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="min-h-[80vh] flex flex-col justify-center py-12"
      id="home-page-container"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Text Content */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium tracking-wide mb-2"
          >
            Welcome to my creative space
          </motion.div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-50 leading-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">{profile.name}</span>
          </h1>

          <div className="h-10 text-xl sm:text-2xl font-semibold text-slate-300">
            I am a <span className="text-cyan-400 border-r-2 border-cyan-400 animate-pulse pr-1">{typedText}</span>
          </div>

          <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
            {profile.subtitle}
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap gap-4 pt-4">
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-medium rounded-xl flex items-center gap-2 cursor-pointer transition-colors duration-200"
                id="hire-me-btn"
              >
                Hire Me <ArrowRight size={18} />
              </motion.button>
            </Link>

            <a href={profile.resumeUrl} download>
              <motion.button
                whileHover={{ scale: 1.03, bg: 'rgba(255, 255, 255, 0.05)' }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 bg-transparent border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-medium rounded-xl flex items-center gap-2 cursor-pointer transition-colors duration-200"
                id="download-resume-btn"
              >
                Download Resume <Download size={18} />
              </motion.button>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 pt-8">
            <span className="text-slate-500 text-sm tracking-wide uppercase font-semibold">Connect:</span>
            <div className="flex gap-4">
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-400 hover:text-blue-400 transition-colors bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800"
              >
                <Github size={20} />
              </a>
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-400 hover:text-blue-400 transition-colors bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={profile.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-400 hover:text-blue-400 transition-colors bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800"
              >
                <Twitter size={20} />
              </a>
              <a
                href={`mailto:${profile.socialLinks.email}`}
                className="p-2 text-slate-400 hover:text-blue-400 transition-colors bg-slate-900 hover:bg-slate-800 rounded-lg border border-slate-800"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Right column: 3D-Like Portrait Showcase */}
        <div className="lg:col-span-5 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6, type: 'spring' }}
            className="relative w-72 h-72 sm:w-96 sm:h-96"
          >
            {/* Soft decorative background glows */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-2xl opacity-20 animate-pulse" />
            <div className="absolute inset-0 bg-slate-900 rounded-3xl overflow-hidden border border-slate-800/80 shadow-2xl shadow-blue-500/10">
              <img
                src={profile.heroImageUrl}
                alt="Developer workspace representation"
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />
              {/* Glassmorphic card overlay details */}
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-slate-950/80 backdrop-blur-md rounded-xl border border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="text-slate-200 font-bold text-sm">Status</h4>
                  <p className="text-xs text-slate-400">Available for projects</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full absolute" />
                  <span className="text-xs text-green-400 font-semibold uppercase tracking-wider pl-1.5">Active</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
