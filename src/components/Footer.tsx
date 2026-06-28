/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Mail, Terminal } from 'lucide-react';
import { UserProfile } from '../types';

interface FooterProps {
  profile: UserProfile;
}

export default function Footer({ profile }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0B1120] border-t border-slate-900 mt-16 py-10" id="global-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Brand Signature */}
          <div className="flex items-center gap-2" id="footer-logo">
            <div className="p-1.5 bg-slate-900 border border-slate-800 rounded-lg text-blue-400">
              <Terminal size={14} />
            </div>
            <span className="font-bold text-slate-300 text-sm tracking-tight">
              Karuna<span className="text-cyan-400">.</span>Dev
            </span>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href={profile.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-slate-500 hover:text-blue-400 bg-slate-950 hover:bg-slate-900 border border-slate-900 rounded-lg transition-colors duration-200"
              aria-label="GitHub Repository Profile"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-slate-500 hover:text-blue-400 bg-slate-950 hover:bg-slate-900 border border-slate-900 rounded-lg transition-colors duration-200"
              aria-label="LinkedIn Professional Network"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={profile.socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-slate-500 hover:text-blue-400 bg-slate-950 hover:bg-slate-900 border border-slate-900 rounded-lg transition-colors duration-200"
              aria-label="Twitter Social Channel"
            >
              <Twitter size={16} />
            </a>
            <a
              href={`mailto:${profile.socialLinks.email}`}
              className="p-1.5 text-slate-500 hover:text-blue-400 bg-slate-950 hover:bg-slate-900 border border-slate-900 rounded-lg transition-colors duration-200"
              aria-label="Email Developer directly"
            >
              <Mail size={16} />
            </a>
          </div>

          {/* Copyright Tag */}
          <p className="text-slate-500 text-xs">
            &copy; {currentYear} {profile.name}. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}
