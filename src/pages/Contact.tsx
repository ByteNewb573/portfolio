/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import axios from 'axios';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, AlertTriangle, ExternalLink, Database, Activity } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [dbStatus, setDbStatus] = useState<{
    connected: boolean;
    uri: string;
    databaseType: string;
    loading: boolean;
  }>({
    connected: false,
    uri: 'Fetching...',
    databaseType: 'Checking...',
    loading: true
  });

  useEffect(() => {
    axios.get('/api/db-status')
      .then(response => {
        if (response.data && response.data.success) {
          setDbStatus({
            connected: response.data.connected,
            uri: response.data.uri,
            databaseType: response.data.databaseType,
            loading: false
          });
        }
      })
      .catch(err => {
        console.error('Error fetching database status:', err);
        setDbStatus({
          connected: false,
          uri: 'None',
          databaseType: 'Local File Storage (Fallback)',
          loading: false
        });
      });
  }, []);

  const [loading, setLoading] = useState(false);
  const [clientErrors, setClientErrors] = useState<Partial<FormState>>({});
  const [submissionResult, setSubmissionResult] = useState<{
    success: boolean;
    message: string;
    emailPreview?: string | null;
  } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (clientErrors[name as keyof FormState]) {
      setClientErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<FormState> = {};
    if (!formData.name.trim()) errors.name = 'Please provide your full name.';
    
    if (!formData.email.trim()) {
      errors.email = 'An email address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        errors.email = 'Please specify a valid email address.';
      }
    }

    if (!formData.subject.trim()) errors.subject = 'Please specify a subject for your message.';
    if (!formData.message.trim()) {
      errors.message = 'The message body cannot be left blank.';
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Please write at least 10 characters for your message.';
    }

    setClientErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionResult(null);

    if (!validateForm()) return;

    try {
      setLoading(true);
      const response = await axios.post('/api/contact', formData);
      
      if (response.data && response.data.success) {
        setSubmissionResult({
          success: true,
          message: response.data.message || 'Your message has been successfully logged!',
          emailPreview: response.data.emailPreview
        });
        // Clear form
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmissionResult({
          success: false,
          message: response.data.message || 'The server rejected your message. Please try again later.'
        });
      }
    } catch (err: any) {
      console.error('Error submitting contact form:', err);
      const errorMessage = err.response?.data?.message || 'Connection error. Please check your internet connection and try again.';
      setSubmissionResult({
        success: false,
        message: errorMessage
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="py-12 space-y-12 text-left"
      id="contact-page-container"
    >
      {/* Title Header */}
      <div className="space-y-2">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-50">Get In Touch</h2>
        <p className="text-slate-400 text-sm max-w-lg">
          Have an exciting project, a role opening, or simply want to say hello? Drop me a message below!
        </p>
        <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mt-2" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Contact Information Cards */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-start">
          <div className="p-6 bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-2xl space-y-6 shadow-xl">
            <h3 className="text-xl font-bold text-slate-200">Contact Details</h3>
            
            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Email Me</h4>
                  <p className="text-slate-200 font-medium text-sm sm:text-base pt-0.5">karunadeshmukh515@gmail.com</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Call Me</h4>
                  <p className="text-slate-200 font-medium text-sm sm:text-base pt-0.5">+91 (555) 019-2834</p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Current Base</h4>
                  <p className="text-slate-200 font-medium text-sm sm:text-base pt-0.5">Maharashtra, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Info Tip Card */}
          <div className="p-6 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-2xl text-left space-y-4">
            <div>
              <h4 className="font-bold text-blue-400 text-sm">Full-Stack Sandbox Notice</h4>
              <p className="text-slate-300 text-xs leading-relaxed mt-1">
                Form submissions actively save into our database store. If no production SMTP keys are defined in your environmental settings, Nodemailer will trigger a fully functional sandbox email simulation link!
              </p>
            </div>

            <div className="pt-3 border-t border-blue-500/15 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Database size={15} className={dbStatus.connected ? "text-emerald-400" : "text-amber-400"} />
                  <span className="text-xs font-bold text-slate-300 tracking-wide uppercase">Database Status</span>
                </div>
                {dbStatus.loading ? (
                  <span className="inline-flex items-center gap-1 text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-mono">
                    <Loader2 size={10} className="animate-spin" /> CHECKING
                  </span>
                ) : dbStatus.connected ? (
                  <span className="inline-flex items-center gap-1.5 text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-mono font-bold animate-pulse">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" /> CONNECTED
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full font-mono font-bold">
                    <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" /> FALLBACK
                  </span>
                )}
              </div>

              <div className="text-[11px] space-y-1 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60 font-mono text-slate-400">
                <div className="flex justify-between gap-2">
                  <span>Engine:</span>
                  <span className="text-slate-200 font-medium">{dbStatus.databaseType}</span>
                </div>
                <div className="flex justify-between gap-2 overflow-hidden">
                  <span>URI Target:</span>
                  <span className="text-slate-300 truncate max-w-[180px]" title={dbStatus.uri}>{dbStatus.uri}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-2xl space-y-6 shadow-2xl relative"
            id="contact-form-form"
          >
            {/* Display feedback status messages */}
            <AnimatePresence mode="wait">
              {submissionResult && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`p-4 rounded-xl border flex items-start gap-3 ${
                    submissionResult.success
                      ? 'bg-green-500/10 border-green-500/30 text-green-300'
                      : 'bg-red-500/10 border-red-500/30 text-red-300'
                  }`}
                  id="contact-form-feedback-alert"
                >
                  <div className="mt-0.5 shrink-0">
                    {submissionResult.success ? (
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                    )}
                  </div>
                  <div className="space-y-2 flex-1">
                    <p className="text-sm font-semibold">{submissionResult.message}</p>
                    {submissionResult.success && submissionResult.emailPreview && (
                      <div className="pt-1.5 border-t border-green-500/20">
                        <a
                          href={submissionResult.emailPreview}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-semibold"
                        >
                          Open Ethereal Simulation Mailbox <ExternalLink size={12} />
                        </a>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name field */}
              <div className="space-y-1.5">
                <label htmlFor="name-input" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name-input"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 bg-slate-950/80 border text-slate-200 text-sm rounded-xl focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 transition-all ${
                    clientErrors.name ? 'border-red-500/40' : 'border-slate-800'
                  }`}
                />
                {clientErrors.name && (
                  <p className="text-red-400 text-xs font-medium pl-1">{clientErrors.name}</p>
                )}
              </div>

              {/* Email field */}
              <div className="space-y-1.5">
                <label htmlFor="email-input" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email-input"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="johndoe@example.com"
                  className={`w-full px-4 py-3 bg-slate-950/80 border text-slate-200 text-sm rounded-xl focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 transition-all ${
                    clientErrors.email ? 'border-red-500/40' : 'border-slate-800'
                  }`}
                />
                {clientErrors.email && (
                  <p className="text-red-400 text-xs font-medium pl-1">{clientErrors.email}</p>
                )}
              </div>
            </div>

            {/* Subject field */}
            <div className="space-y-1.5">
              <label htmlFor="subject-input" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Subject
              </label>
              <input
                type="text"
                id="subject-input"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Collaboration opportunity"
                className={`w-full px-4 py-3 bg-slate-950/80 border text-slate-200 text-sm rounded-xl focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 transition-all ${
                  clientErrors.subject ? 'border-red-500/40' : 'border-slate-800'
                }`}
              />
              {clientErrors.subject && (
                <p className="text-red-400 text-xs font-medium pl-1">{clientErrors.subject}</p>
              )}
            </div>

            {/* Message field */}
            <div className="space-y-1.5">
              <label htmlFor="message-input" className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Message Content
              </label>
              <textarea
                id="message-input"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={5}
                placeholder="Tell me about your project context or collaboration goals..."
                className={`w-full px-4 py-3 bg-slate-950/80 border text-slate-200 text-sm rounded-xl focus:outline-none focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 transition-all resize-none ${
                  clientErrors.message ? 'border-red-500/40' : 'border-slate-800'
                }`}
              />
              {clientErrors.message && (
                <p className="text-red-400 text-xs font-medium pl-1">{clientErrors.message}</p>
              )}
            </div>

            {/* Submit button */}
            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:from-slate-800 disabled:to-slate-800 text-white font-semibold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 shadow-lg hover:shadow-blue-500/10 disabled:cursor-not-allowed"
                id="contact-submit-btn"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Transmitting message...
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
