/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import axios from 'axios';
import { Github, ExternalLink, Loader2, AlertCircle, FolderGit } from 'lucide-react';
import { Project } from '../types';

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get('/api/projects');
        if (response.data && response.data.success) {
          setProjects(response.data.data);
        } else {
          setError('Failed to fetch projects catalog.');
        }
      } catch (err: any) {
        console.error('Error fetching projects:', err);
        setError('Connection error: could not fetch software projects list.');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4" id="projects-loading">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
        <p className="text-slate-400 text-sm">Querying projects catalog database...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center max-w-md mx-auto space-y-4" id="projects-error">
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
      id="projects-page-container"
    >
      {/* Page Title Header */}
      <div className="space-y-2">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-50">Recent Creations</h2>
        <p className="text-slate-400 text-sm max-w-lg">
          Explore a selection of my recently completed full-stack projects, cloud architectures, and visual design interfaces.
        </p>
        <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mt-2" />
      </div>

      {/* Grid structure */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            whileHover={{ y: -6 }}
            key={project.id || index}
            className="flex flex-col h-full bg-slate-900/60 backdrop-blur-md border border-slate-800/80 hover:border-slate-700/60 rounded-2xl overflow-hidden shadow-2xl hover:shadow-blue-500/5 group transition-all duration-300"
          >
            {/* Visual Thumbnail Frame */}
            <div className="relative aspect-video overflow-hidden bg-slate-950">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {project.featured && (
                <span className="absolute top-3 right-3 px-2.5 py-0.5 bg-blue-500 text-white text-xs font-bold rounded-md uppercase tracking-wider shadow-lg">
                  Featured
                </span>
              )}
            </div>

            {/* Project Details */}
            <div className="p-6 flex flex-col flex-grow space-y-4">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Technologies Tag List */}
              <div className="flex flex-wrap gap-1.5 pt-2 flex-grow items-start content-start">
                {project.technologies.map((tech, tIndex) => (
                  <span
                    key={tIndex}
                    className="px-2.5 py-0.5 bg-slate-950/80 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/20 text-xs font-medium rounded-md transition-all duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* External Routing Links */}
              <div className="flex gap-4 pt-4 border-t border-slate-800/80">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white font-medium text-xs rounded-xl flex items-center justify-center gap-2 border border-slate-800 hover:border-slate-700 transition-colors duration-200 cursor-pointer"
                  id={`project-github-link-${index}`}
                >
                  <Github size={14} /> Repository
                </a>
                <a
                  href={project.demoUrl}
                  className="flex-1 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-medium text-xs rounded-xl flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer"
                  id={`project-demo-link-${index}`}
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}

        {projects.length === 0 && (
          <div className="col-span-full py-16 text-center border-2 border-dashed border-slate-800 rounded-2xl">
            <FolderGit className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-slate-400">No Projects Found</h4>
            <p className="text-slate-500 text-sm">Please register sample projects on the database backend.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
