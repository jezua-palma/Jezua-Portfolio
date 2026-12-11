import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Phone, Mail, MapPin, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { CONTACT_EMAIL, HCAPTCHA_SITE_KEY, WEB3FORMS_ACCESS_KEY } from '../contact';

let hcaptchaLoadPromise;

const loadHCaptcha = () => {
  if (window.hcaptcha?.render) return Promise.resolve(window.hcaptcha);
  if (!hcaptchaLoadPromise) {
    hcaptchaLoadPromise = new Promise((resolve, reject) => {
      const callbackName = `portfolioHCaptchaLoaded_${Math.random().toString(36).slice(2)}`;
      const script = document.createElement('script');
      let timeoutId;
      const clearCallback = () => {
        clearTimeout(timeoutId);
        delete window[callbackName];
      };
      const fail = (error) => {
        clearCallback();
        hcaptchaLoadPromise = null;
        reject(error);
      };

      window[callbackName] = () => {
        const hcaptcha = window.hcaptcha;
        if (hcaptcha?.render) {
          clearCallback();
          resolve(hcaptcha);
        } else {
          fail(new Error('hCaptcha did not initialize.'));
        }
      };

      script.src = `https://js.hcaptcha.com/1/api.js?onload=${callbackName}&render=explicit&recaptchacompat=off`;
      script.async = true;
      script.defer = true;
      script.onerror = () => fail(new Error('Unable to load hCaptcha.'));
      timeoutId = setTimeout(() => fail(new Error('Timed out while loading hCaptcha.')), 15000);
      document.head.appendChild(script);
    });
  }
  return hcaptchaLoadPromise;
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Hire Me',
    message: ''
  });
  
  const [status, setStatus] = useState({
    submitting: false,
    success: null,
    message: '',
    fallbackHref: ''
  });
  const [hcaptchaToken, setHcaptchaToken] = useState('');
  const [captchaError, setCaptchaError] = useState('');
  const captchaContainerRef = useRef(null);
  const captchaWidgetRef = useRef(null);

  useEffect(() => {
    if (!HCAPTCHA_SITE_KEY) return undefined;
    let active = true;

    loadHCaptcha()
      .then((hcaptcha) => {
        if (!active || !captchaContainerRef.current) return;
        captchaWidgetRef.current = hcaptcha.render(captchaContainerRef.current, {
          sitekey: HCAPTCHA_SITE_KEY,
          size: 'compact',
          callback: setHcaptchaToken,
          'expired-callback': () => setHcaptchaToken(''),
          'error-callback': () => {
            setHcaptchaToken('');
            setCaptchaError('Anti-spam verification failed to load. Please email directly.');
          },
        });
      })
      .catch((error) => {
        console.error('hCaptcha initialization error:', error);
        if (active) setCaptchaError('Anti-spam verification is unavailable. Please email directly.');
      });

    return () => {
      active = false;
      if (captchaWidgetRef.current !== null && window.hcaptcha) {
        window.hcaptcha.remove(captchaWidgetRef.current);
        captchaWidgetRef.current = null;
      }
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getEmailDraftHref = () => {
    const subject = `Portfolio inquiry: ${formData.subject}`;
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Inquiry type: ${formData.subject}`,
      '',
      formData.message,
    ].join('\n');
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      showFeedback(false, 'Please fill out all required fields.');
      return;
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      showFeedback(
        false,
        'The form service is unavailable. You can still send your inquiry using your email app.',
        getEmailDraftHref(),
      );
      return;
    }

    if (!HCAPTCHA_SITE_KEY || !hcaptchaToken || captchaError) {
      showFeedback(
        false,
        'Please complete the anti-spam check, or send your inquiry using your email app.',
        getEmailDraftHref(),
      );
      return;
    }

    setStatus({ submitting: true, success: null, message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: `New Portfolio Inquiry: ${formData.subject} from ${formData.name.trim()}`,
          message: formData.message.trim(),
          from_name: 'Jezua dev Portfolio',
          replyto: formData.email.trim(),
          'h-captcha-response': hcaptchaToken,
        })
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success !== true) {
        throw new Error(data.message || 'Submission failed');
      }

      showFeedback(true, 'Message sent successfully! I will reach back to you shortly.');
      setFormData({ name: '', email: '', subject: 'Hire Me', message: '' });
      setHcaptchaToken('');
      window.hcaptcha?.reset(captchaWidgetRef.current);
    } catch (error) {
      console.error('Web3Forms error:', error);
      setHcaptchaToken('');
      window.hcaptcha?.reset(captchaWidgetRef.current);
      showFeedback(
        false,
        'The form could not send your message. You can still send it using your email app.',
        getEmailDraftHref(),
      );
    }
  };

  const showFeedback = (isSuccess, text, fallbackHref = '') => {
    setStatus({
      submitting: false,
      success: isSuccess,
      message: text,
      fallbackHref,
    });
    
    // Auto clear toast after 5 seconds
    setTimeout(() => {
      setStatus(prev => ({ ...prev, success: null, message: '', fallbackHref: '' }));
    }, 5000);
  };

  return (
    <section id="contact" className="relative py-24 border-t border-white/5 overflow-hidden">
      <div className="glow-sphere w-[500px] h-[500px] bg-neon-indigo/5 top-20 right-10" />

      {/* Global Status Toast Alert */}
      <AnimatePresence>
        {status.message && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            role={status.success ? 'status' : 'alert'}
            aria-live={status.success ? 'polite' : 'assertive'}
            className={`fixed top-20 left-4 right-4 sm:left-auto sm:right-10 z-50 p-4 rounded-xl border shadow-2xl flex items-center space-x-3 w-auto sm:w-full max-w-sm font-sans ${
              status.success 
                ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-300' 
                : 'bg-rose-950/90 border-rose-500/30 text-rose-300'
            }`}
          >
            {status.success ? (
              <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
            )}
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium leading-relaxed">{status.message}</p>
              {status.fallbackHref && (
                <a
                  href={status.fallbackHref}
                  className="mt-2 inline-block text-xs sm:text-sm font-bold underline underline-offset-2"
                >
                  Open email draft for {CONTACT_EMAIL}
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let's Work <span className="gradient-text">Together</span>
          </h2>
          <div className="mt-2 text-sm text-gray-500 font-mono">
            GET IN TOUCH FOR JOB APPLICATIONS OR FREELANCE
          </div>
          <div className="w-16 h-1 bg-gradient-to-r from-neon-cyan to-neon-violet mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Quick Contact Info Cards (Left) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Availability Widget */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group select-none">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
              <div className="flex items-center space-x-4">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <div>
                  <h4 className="text-sm font-extrabold text-white leading-tight">Current Availability</h4>
                  <p className="text-xs text-gray-500 mt-0.5 leading-normal">Open to full-time engineering and visual custom systems inquiries.</p>
                </div>
              </div>
            </div>

            {/* Direct Channels */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-6">
              
              {/* Mail */}
              <div className="flex items-start space-x-4 group">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-neon-cyan group-hover:border-neon-cyan/30 transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest font-mono">Direct Email</span>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="block min-w-0 break-all text-sm sm:text-base font-bold text-white hover:text-neon-cyan transition-colors mt-0.5">
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              {/* Call */}
              <div className="flex items-start space-x-4 group">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-neon-violet group-hover:border-neon-violet/30 transition-all duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest font-mono">Direct Phone Call</span>
                  <div className="space-y-1 mt-0.5 text-sm sm:text-base font-bold text-white">
                    <a href="tel:+639773516472" className="block hover:text-neon-violet transition-colors">
                      +63 977 351 6472
                    </a>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start space-x-4 group">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-neon-fuchsia group-hover:border-neon-fuchsia/30 transition-all duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest font-mono">Location Coordinates</span>
                  <p className="text-sm sm:text-base font-bold text-white mt-0.5 leading-tight">
                    M. Pandeno St. Siniloan, Laguna, Philippines
                  </p>
                  <span className="text-[10px] text-gray-500 mt-1 block">Remote & Hybrid Ready</span>
                </div>
              </div>

            </div>

          </div>

          {/* Interactive Form Panel (Right) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 rounded-2xl border border-white/5 shadow-xl relative">
              <form onSubmit={handleSubmit} className="min-w-0 space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Sender Name */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs sm:text-sm font-semibold text-gray-300">
                      Your Name <span className="text-neon-rose">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Recruiter Name"
                      className="w-full glass-input"
                      required
                    />
                  </div>

                  {/* Sender Email */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs sm:text-sm font-semibold text-gray-300">
                      Your Email <span className="text-neon-rose">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="hiring@company.com"
                      className="w-full glass-input"
                      required
                    />
                  </div>

                </div>

                {/* Subject Selection Category */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs sm:text-sm font-semibold text-gray-300">
                    Inquiry Reason
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full glass-input appearance-none bg-[#0b0825] cursor-pointer"
                  >
                    <option value="Hire Me">Full-Time Job Hiring Opportunity</option>
                    <option value="Freelance Project">Freelance Visual System Request</option>
                    <option value="Business Inquiry">General Business Collaboration</option>
                    <option value="General Question">Quick Developer Inquiry</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs sm:text-sm font-semibold text-gray-300">
                    Your Message <span className="text-neon-rose">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, timeline, or open role..."
                    rows="6"
                    className="w-full glass-input resize-none"
                    required
                  ></textarea>
                </div>

                {HCAPTCHA_SITE_KEY ? (
                  <div>
                    <div ref={captchaContainerRef} />
                    {captchaError && <p className="mt-2 text-sm text-rose-300">{captchaError}</p>}
                  </div>
                ) : (
                  <p className="text-sm text-amber-300">
                    Contact verification is not configured. Please email {CONTACT_EMAIL} directly.
                  </p>
                )}

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={status.submitting}
                  className="w-full py-4 rounded-xl gradient-btn flex items-center justify-center space-x-2 font-bold text-sm sm:text-base disabled:opacity-50 select-none shadow-[0_4px_20px_rgba(99,102,241,0.2)]"
                >
                  {status.submitting ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#030014] fill-current" />
                      <span className="text-[#030014]">Send Inquiry Details</span>
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
