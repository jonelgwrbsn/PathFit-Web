import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

export const ContactPage = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-2 block">We'd love to hear from you</span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Get in touch</h1>
            <p className="text-slate-500 text-lg leading-relaxed">
              Have a question about your training plan? Need technical support? 
              Or just want to share your success story? Our team is here to help.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-4 group hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg mb-1">Chat to us</h3>
                <p className="text-slate-500 text-sm mb-2">Our friendly team is here to help.</p>
                <a href="mailto:hello@pathfit.com" className="text-teal-600 font-bold hover:underline">hello@pathfit.com</a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-4 group hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg mb-1">Visit us</h3>
                <p className="text-slate-500 text-sm mb-2">Come say hello at our office HQ.</p>
                <p className="text-slate-900 font-medium">100 Smith Street<br/>Collingwood VIC 3066 AU</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-4 group hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg mb-1">Support Hours</h3>
                <p className="text-slate-500 text-sm mb-2">We are available 24/7.</p>
                <p className="text-slate-900 font-medium">Mon-Fri: 9am - 5pm<br/>Sat-Sun: 10am - 2pm</p>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white p-8 md:p-10 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 relative overflow-hidden"
          >
            {/* Decorative background blob */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />

            <form onSubmit={handleSubmit} className="relative space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">First & Last Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Jane Doe"
                    className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-teal-500 transition-all"
                    value={formState.name}
                    onChange={e => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="e.g. jane@example.com"
                    className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-teal-500 transition-all"
                    value={formState.email}
                    onChange={e => setFormState({...formState, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                <select 
                  className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-teal-500 transition-all text-slate-600 font-medium"
                  value={formState.subject}
                  onChange={e => setFormState({...formState, subject: e.target.value})}
                >
                  <option>General Inquiry</option>
                  <option>Technical Support</option>
                  <option>Billing Question</option>
                  <option>Partnership Proposal</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                <textarea 
                  required
                  placeholder="Tell us how we can help..."
                  className="w-full bg-slate-50 border-none rounded-xl p-4 h-40 resize-none focus:ring-2 focus:ring-teal-500 transition-all"
                  value={formState.message}
                  onChange={e => setFormState({...formState, message: e.target.value})}
                />
              </div>

              <div className="pt-4">
                <Button 
                  type="submit" 
                  disabled={isSubmitted}
                  className={`w-full h-14 rounded-xl text-lg font-bold transition-all ${
                    isSubmitted ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-slate-900 hover:bg-slate-800'
                  }`}
                >
                  {isSubmitted ? (
                    <span className="flex items-center gap-2"><ArrowRight className="animate-ping w-4 h-4" /> Message Sent!</span>
                  ) : (
                    <span className="flex items-center gap-2"><Send size={20} /> Send Message</span>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>

        </div>

        {/* FAQ Teaser */}
        <div className="mt-24 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
               <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2"><MessageSquare size={16} className="text-teal-500"/> Can I cancel my subscription?</h4>
               <p className="text-slate-500 text-sm">Yes, you can cancel anytime from your account settings. No hidden fees.</p>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
               <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2"><MessageSquare size={16} className="text-teal-500"/> How do I track my recovery?</h4>
               <p className="text-slate-500 text-sm">Use the Journal tab to log your daily mood and recovery metrics manually or sync with a device.</p>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};
