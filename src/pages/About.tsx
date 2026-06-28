/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Download, Calendar, MapPin } from 'lucide-react';
import { UserProfile } from '../types';

interface AboutProps {
  profile: UserProfile;
}

export default function About({ profile }: AboutProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="py-12 space-y-16"
      id="about-page-container"
    >
      {/* Introduction Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Profile Image (Left) */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            {/* Glowing rim */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur opacity-30" />
            <div className="w-full h-full bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-xl relative">
              <img
                src={profile.profileImageUrl}
                alt={profile.name}
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Written bio (Right) */}
        <div className="lg:col-span-8 space-y-6 text-left">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-50">About Me</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" />
          </div>

          <h3 className="text-xl font-semibold text-blue-400">
            {profile.title}
          </h3>

          <p className="text-slate-300 leading-relaxed text-lg">
            {profile.aboutText}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-400 pt-2">
            <div className="flex items-center gap-2.5">
              <MapPin size={18} className="text-cyan-400" />
              <span>Maharashtra, India</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Calendar size={18} className="text-cyan-400" />
              <span>Web Developer Intern</span>
            </div>
          </div>

          <div className="pt-4">
            <a href={profile.resumeUrl} download>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-medium rounded-xl flex items-center gap-2 cursor-pointer transition-colors"
                id="about-download-resume-btn"
              >
                Download Full Resume <Download size={18} />
              </motion.button>
            </a>
          </div>
        </div>
      </div>

      {/* Timeline Section: Education & Experience */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
        {/* Work Experience */}
        <div className="space-y-6" id="about-experience-section">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-400">
              <Briefcase size={22} />
            </div>
            <h4 className="text-2xl font-bold text-slate-50">Professional Experience</h4>
          </div>

          <div className="relative border-l border-slate-800 pl-6 ml-6 space-y-8">
            {profile.experience.map((exp, index) => (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                key={index}
                className="relative"
              >
                {/* Node indicator */}
                <span className="absolute -left-[31px] top-1.5 w-3 h-3 bg-blue-500 border-2 border-slate-950 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-blue-400 tracking-wider bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
                    {exp.period}
                  </span>
                  <h5 className="text-lg font-bold text-slate-200 pt-1">{exp.role}</h5>
                  <p className="text-sm text-cyan-400 font-medium">{exp.company}</p>
                  <p className="text-slate-400 text-sm leading-relaxed pt-2">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education History */}
        <div className="space-y-6" id="about-education-section">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-cyan-400">
              <GraduationCap size={22} />
            </div>
            <h4 className="text-2xl font-bold text-slate-50">Academic Education</h4>
          </div>

          <div className="relative border-l border-slate-800 pl-6 ml-6 space-y-8">
            {profile.education.map((edu, index) => (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                key={index}
                className="relative"
              >
                {/* Node indicator */}
                <span className="absolute -left-[31px] top-1.5 w-3 h-3 bg-cyan-500 border-2 border-slate-950 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-cyan-400 tracking-wider bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/20">
                    {edu.period}
                  </span>
                  <h5 className="text-lg font-bold text-slate-200 pt-1">{edu.degree}</h5>
                  <p className="text-sm text-blue-400 font-medium">{edu.institution}</p>
                  <p className="text-slate-400 text-sm leading-relaxed pt-2">{edu.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
