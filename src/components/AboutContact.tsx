/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Mail, Send, Camera, Info, Trash2, CheckCircle2, Inbox, ArrowUpRight
} from 'lucide-react';
import { ContactMessage } from '../types';
import { PHOTOGRAPHER_INFO } from '../data/photos';

interface AboutContactProps {
  isOpen: boolean;
  onClose: () => void;
  inquiringPhotoTitle: string | null;
  resetInquiryTitle: () => void;
}

export default function AboutContact({
  isOpen,
  onClose,
  inquiringPhotoTitle,
  resetInquiryTitle
}: AboutContactProps) {
  // Local state for contact form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  // Submission indicator and state list of stored messages
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [savedMessages, setSavedMessages] = useState<ContactMessage[]>([]);

  // Pre-populate input when someone inquires about a specific print
  useEffect(() => {
    if (inquiringPhotoTitle) {
      setSubject(`Fine Art Print Inquiry — "${inquiringPhotoTitle}"`);
      setMessage(`Hi Linus,\n\nI am interested in acquiring a fine art gallery print of your work: "${inquiringPhotoTitle}". Please let me know available dimensions, paper types, and shipping estimates to [Your City/Country].\n\nBest regards,\n`);
    } else if (isOpen) {
      // Clear form only on fresh opens (not prints)
      setSubject('');
      setMessage('');
    }
  }, [inquiringPhotoTitle, isOpen]);

  // Load existing client messages from browser persistence
  useEffect(() => {
    const list = localStorage.getItem('linus_portfolio_messages');
    if (list) {
      setSavedMessages(JSON.parse(list));
    }
  }, [isOpen, isSuccess]);

  // Close with Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Submit form handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    // Simulate sending email transmission delay
    setTimeout(() => {
      const newMessage: ContactMessage = {
        id: `msg-${Date.now()}`,
        name,
        email,
        subject: subject || 'General Partnership Inquiries',
        message,
        date: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      };

      // Add to array and save to local storage for realistic client persistence
      const currentMessages = [newMessage, ...savedMessages];
      localStorage.setItem('linus_portfolio_messages', JSON.stringify(currentMessages));
      setSavedMessages(currentMessages);

      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Clear fields
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      resetInquiryTitle();

      // Reset success checkmark banner after 4 seconds
      setTimeout(() => setIsSuccess(false), 4500);
    }, 1200);
  };

  // Delete message from testing queue
  const handleDeleteMessage = (id: string) => {
    const updated = savedMessages.filter(m => m.id !== id);
    localStorage.setItem('linus_portfolio_messages', JSON.stringify(updated));
    setSavedMessages(updated);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Shadow Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
          />

          {/* Drawer Body Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeOut' }}
            className="fixed right-0 top-0 bottom-0 w-full sm:max-w-md md:max-w-lg bg-white border-l border-zinc-200 z-50 overflow-y-auto"
          >
            {/* Header section */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-5 border-b border-zinc-100 flex justify-between items-center z-10">
              <div className="flex items-center gap-2">
                <Info size={16} className="text-zinc-400" />
                <span className="font-mono text-xs tracking-widest text-zinc-500 uppercase">
                  Profile & Contact
                </span>
              </div>
              <button
                id="close-about-btn"
                onClick={onClose}
                className="p-1 px-2 text-zinc-500 hover:text-zinc-900 transition-colors uppercase text-[10px] font-mono tracking-wider flex items-center gap-1 cursor-pointer"
              >
                <span>Close</span>
                <X size={14} />
              </button>
            </div>

            {/* Inner Content */}
            <div className="p-6 md:p-8 flex flex-col gap-8">
              
              {/* Profile Intro Bio */}
              <div>
                <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase block mb-1 font-medium">
                  The Artist
                </span>
                <h3 className="font-serif text-2xl font-light text-zinc-900 uppercase tracking-wider mb-3">
                  {PHOTOGRAPHER_INFO.name}
                </h3>
                <p className="font-sans text-sm font-light text-zinc-600 leading-relaxed">
                  {PHOTOGRAPHER_INFO.bio}
                </p>
                <div className="mt-4 flex flex-col gap-1.5 text-xs font-mono text-zinc-500 text-left">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>{PHOTOGRAPHER_INFO.location}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
                    <span>Studio Representative: studio@hardwick.gallery</span>
                  </span>
                </div>
              </div>

              {/* The Gear Manifesto */}
              <div className="p-5 bg-zinc-50 border border-zinc-100 rounded-sm">
                <div className="flex items-center gap-2 mb-3.5">
                  <Camera size={14} className="text-zinc-500" />
                  <h4 className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
                    Artist's Toolkit (Hardware)
                  </h4>
                </div>

                <div className="flex flex-col gap-4">
                  {PHOTOGRAPHER_INFO.gear.map((gearSpec) => (
                    <div key={gearSpec.category}>
                      <span className="text-[10px] font-mono text-zinc-400 uppercase block mb-1">
                        {gearSpec.category}
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-zinc-700 font-light list-inside list-disc pl-1">
                        {gearSpec.items.map((item) => (
                          <li key={item} className="marker:text-zinc-300">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inquiry & Contact Portal */}
              <div className="border-t border-zinc-100 pt-6">
                <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase block mb-1 font-medium">
                  Connect & Inquire
                </span>
                <h3 className="font-serif text-lg text-zinc-900 tracking-wide mb-4 uppercase font-light">
                  Digital Correspondence
                </h3>

                {isSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-5 p-4 rounded-sm bg-emerald-50/50 border border-emerald-100 flex items-start gap-3"
                  >
                    <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={16} />
                    <div>
                      <h5 className="text-xs font-mono font-medium text-emerald-800 uppercase">
                        Transmission Successful
                      </h5>
                      <p className="text-[11px] text-zinc-600 font-light mt-0.5 leading-relaxed">
                        Your mail has been added to Linus Hardwick's private inquiries registry. You can audit it below.
                      </p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {/* Row: Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="client-name" className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        Your Name *
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="p-3 bg-zinc-50 border border-zinc-150 text-xs rounded-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-300 focus:bg-white transition-all font-light"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="client-email" className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        id="client-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="p-3 bg-zinc-50 border border-zinc-150 text-xs rounded-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-300 focus:bg-white transition-all font-light"
                      />
                    </div>
                  </div>

                  {/* Subject line */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="client-subject" className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      Subject Matter
                    </label>
                    <input
                      id="client-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Fine Art Print / Commercial License"
                      className="p-3 bg-zinc-50 border border-zinc-150 text-xs rounded-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-300 focus:bg-white transition-all font-light"
                    />
                  </div>

                  {/* Message body */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="client-message" className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      Letter *
                    </label>
                    <textarea
                      id="client-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify size requirements or details..."
                      className="p-3 bg-zinc-50 border border-zinc-150 text-xs rounded-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-300 focus:bg-white transition-all leading-relaxed font-light resize-none"
                    />
                  </div>

                  <button
                    id="submit-contact-form-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-2 py-3 bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-100 disabled:text-zinc-400 text-white font-sans font-medium text-xs tracking-widest uppercase rounded-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting Letter...</span>
                      </>
                    ) : (
                      <>
                        <Send size={12} />
                        <span>Send Correspondence</span>
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Local testing Submissions Log (Inbox) */}
              <div className="border-t border-zinc-100 pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Inbox size={14} className="text-zinc-400" />
                    <h4 className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">
                      Client Submissions Log (Testing)
                    </h4>
                  </div>
                  {savedMessages.length > 0 && (
                    <button
                      onClick={() => {
                        localStorage.removeItem('linus_portfolio_messages');
                        setSavedMessages([]);
                      }}
                      className="text-[9px] font-mono text-zinc-500 hover:text-red-500 uppercase tracking-widest flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <Trash2 size={10} />
                      <span>Clear All</span>
                    </button>
                  )}
                </div>

                {savedMessages.length === 0 ? (
                  <div className="p-6 bg-zinc-50 border border-dashed border-zinc-200 text-center rounded-sm">
                    <span className="text-[10px] font-mono text-zinc-400 tracking-wider block uppercase font-medium">
                      Inbound registry empty
                    </span>
                    <span className="text-[9px] text-zinc-400 font-light block mt-1 leading-normal max-w-[280px] mx-auto">
                      Submit a test inquiry above. Messages appear here instantly, verifying correct state persistence in real-time.
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-1">
                    {savedMessages.map((msg) => (
                      <div 
                        key={msg.id}
                        className="p-4 bg-zinc-50 border border-zinc-100 rounded-sm hover:border-zinc-200 transition-all text-left"
                      >
                        <div className="flex justify-between items-start gap-2 mb-1.5">
                          <span className="text-[10px] font-mono font-medium text-zinc-800 truncate max-w-[120px]">
                            {msg.name}
                          </span>
                          <span className="text-[9px] font-mono text-zinc-400">
                             {msg.date}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-650 font-medium block truncate">
                          RE: {msg.subject}
                        </span>
                        <p className="text-[11px] text-zinc-500 font-mono italic mt-1 line-clamp-2 leading-relaxed">
                          "{msg.message}"
                        </p>
                        <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-zinc-100">
                          <span className="text-[9px] font-mono text-zinc-400 lowercase underline leading-none">
                            {msg.email}
                          </span>
                          <button
                            onClick={() => handleDeleteMessage(msg.id)}
                            className="text-zinc-400 hover:text-red-500 p-0.5 rounded transition-colors cursor-pointer"
                            title="Delete Registry Log"
                          >
                            <Trash2 size={11} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
