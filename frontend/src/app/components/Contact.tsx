import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, MessageCircle, Clock, CheckCircle2, Instagram } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import PageHeader from './PageHeader';

export default function Contact() {
    const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    });
    const [focusedField, setFocusedField] = useState<string | null>(null);
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
        const res = await fetch(`${(import.meta as any).env.VITE_API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: `Subject: ${formData.subject}\n\n${formData.message}`,
        }),
        });
        const data = await res.json();
        if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
        setStatus('error');
        }
    } catch (err) {
        setStatus('error');
    }
    };

    const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value,
    });
    };

  const fieldClass = (field: string) =>
    `w-full px-4 py-3 bg-[#24231f] border text-[#f3efe7] placeholder:text-[#8a8377] rounded-lg focus:outline-none transition-all ${
      focusedField === field ? 'border-[#d4805f] ring-2 ring-[#d4805f]/20' : 'border-white/10'
    }`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-5xl mx-auto">
        <PageHeader
          title="Contact Me"
          subtitle="Feel free to reach out for project inquiries, collaborations, or just to say hello!"
        />

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="bg-[#2a2823] border border-white/10 rounded-2xl p-8">
              <div>
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-[#e7e1d6] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={fieldClass('name')}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#e7e1d6] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={fieldClass('email')}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-[#e7e1d6] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('subject')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={fieldClass('subject')}
                    placeholder="Project Collaboration"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#e7e1d6] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows={6}
                    className={`${fieldClass('message')} resize-none`}
                    placeholder="Tell me about your project or inquiry..."
                  />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full sm:w-auto px-8 py-3 bg-[#f3efe7] text-[#24231f] font-medium rounded-lg hover:bg-white transition-all flex items-center justify-center gap-2 disabled:cursor-wait disabled:opacity-70"
                    whileTap={{ scale: 0.95 }}
                  >
                    <Send size={18} />
                    {status === 'loading' ? 'Sending…' : 'Send Message'}
                  </motion.button>
                  <p role="status" className="text-sm">
                    {status === 'success' && (
                      <span className="flex items-center gap-2 text-[#9fc79a]">
                        <CheckCircle2 size={16} /> Thanks! Your message is on its way.
                      </span>
                    )}
                    {status === 'error' && (
                      <span className="text-[#e8806a]">Something went wrong. Please try again, or email me directly.</span>
                    )}
                  </p>
                </div>
              </div>
            </form>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="bg-[#2a2823] border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-[#f3efe7] mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-[#d4805f] rounded-full"></div>
                Contact Information
              </h2>
              <div className="space-y-4">
                <motion.div
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/[.04] transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                    <Mail className="text-[#d4805f]" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-[#f3efe7]">Email</p>
                    <a
                      href="mailto:kostubk@gmail.com"
                      className="text-[#a59e90] hover:text-[#f3efe7] transition-colors"
                    >
                      kostubk@gmail.com
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/[.04] transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                    <Phone className="text-[#d4805f]" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-[#f3efe7]">Phone</p>
                    <a
                      href="tel:+14436661624"
                      className="text-[#a59e90] hover:text-[#f3efe7] transition-colors"
                    >
                      +1 (443) 666-1624
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/[.04] transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                    <MapPin className="text-[#d4805f]" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-[#f3efe7]">Location</p>
                    <p className="text-[#a59e90]">
                      Boston, MA + Garnet Valley, PA
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="bg-[#2a2823] border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-[#f3efe7] mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-[#d4805f] rounded-full"></div>
                Connect With Me
              </h2>
              <div className="space-y-3">
                <motion.a
                  href="https://github.com/Kostub17/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-white/[.03] border border-white/10 rounded-lg hover:bg-white/[.06] hover:border-[#d4805f]/40 transition-all"
                >
                  <Github className="text-[#a59e90]" size={24} />
                  <span className="text-[#f3efe7]">GitHub</span>
                </motion.a>
                <motion.a
                  href="https://linkedin.com/in/kostubkumar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-white/[.03] border border-white/10 rounded-lg hover:bg-white/[.06] hover:border-[#d4805f]/40 transition-all"
                >
                  <Linkedin className="text-[#a59e90]" size={24} />
                  <span className="text-[#f3efe7]">LinkedIn</span>
                </motion.a>
                <motion.a
                  href="https://instagram.com/kostub_kumar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-white/[.03] border border-white/10 rounded-lg hover:bg-white/[.06] hover:border-[#d4805f]/40 transition-all"
                >
                  <Instagram className="text-[#a59e90]" size={24} />
                  <span className="text-[#f3efe7]">Instagram</span>
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
