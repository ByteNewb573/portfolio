/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import axios from 'axios';
import { AnimatePresence, motion } from 'motion/react';
import { Loader2 } from 'lucide-react';
import { UserProfile } from './types';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Page Components
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

// Internal router component to manage useLocation for Framer Motion transitions
function AnimatedRoutes({ profile }: { profile: UserProfile }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home profile={profile} />} />
          <Route path="/about" element={<About profile={profile} />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/profile');
        if (response.data && response.data.success) {
          setProfile(response.data.data);
        } else {
          setError('Failed to fetch profile settings.');
        }
      } catch (err: any) {
        console.error('Error loading developer profile:', err);
        setError('Error establishing server connection. Please refresh the page.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0B1120] text-slate-100 space-y-4">
        <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
        <p className="text-sm tracking-wider font-semibold text-slate-400 uppercase">Bootstrapping Full-Stack Workspace...</p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#0B1120] text-slate-100 p-4 text-center">
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl max-w-sm">
          <h2 className="text-lg font-bold mb-2">Startup Failure</h2>
          <p className="text-sm text-slate-300">{error || 'Unable to establish server-side profile configuration.'}</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col font-sans" id="applet-main-frame">
        
        {/* Navigation Bar */}
        <Navbar />

        {/* Primary Page Canvas */}
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          {/* Subtle Ambient Background Decorative Glows */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <AnimatedRoutes profile={profile} />
        </main>

        {/* Footer */}
        <Footer profile={profile} />

      </div>
    </Router>
  );
}
