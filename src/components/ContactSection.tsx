import {useState, type FormEvent} from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Building2,
  Copy,
  Check,
  Send,
} from 'lucide-react';
import {COMPANY_INFO} from '../data/companyData';
import SectionHeading from './SectionHeading';

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState<'cin' | 'address' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (text: string, field: 'cin' | 'address') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted context; ignore gracefully
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please enter your inquiry message.');
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-24 bg-neutral-950 border-b border-white/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Contact & Corporate Details"
          subtitle="Reach Adambridge Private Limited directly at our Valanchery registered office or submit a project inquiry below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Official Corporate Registration & Address */}
          <div className="lg:col-span-5 bg-black border border-white/15 p-7 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-normal uppercase tracking-widest text-neutral-400 mb-2">
                Registered Entity
              </p>
              <h3 className="text-xl font-bold text-white">
                {COMPANY_INFO.name}
              </h3>
            </div>

            <div className="pt-4 border-t border-white/15 space-y-5">
              {/* CIN */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-white shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-1">
                      Company CIN
                    </div>
                    <div className="text-sm font-bold text-white tabular-nums tracking-wide">
                      {COMPANY_INFO.cin}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(COMPANY_INFO.cin, 'cin')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer shrink-0"
                  aria-label="Copy Company CIN"
                >
                  {copiedField === 'cin' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Address */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-white shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-1">
                      Registered Address
                    </div>
                    <address className="not-italic text-sm font-normal text-neutral-200 leading-relaxed">
                      Building number : 17/412-A , Moochikal Valanchery PO,
                      <br />
                      Valanchery Kerala - 676552
                    </address>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(COMPANY_INFO.fullAddress, 'address')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider border border-white/25 text-white hover:bg-white hover:text-black transition-colors cursor-pointer shrink-0"
                  aria-label="Copy Registered Address"
                >
                  {copiedField === 'address' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-1">
                    Contact Number
                  </div>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="text-sm font-bold text-white hover:underline tabular-nums"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-1">
                    Email Id
                  </div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-sm font-bold text-white hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Corporate Inquiry Form */}
          <div className="lg:col-span-7 bg-black border border-white/15 p-7 sm:p-8">
            <h3 className="text-lg font-bold uppercase tracking-widest text-white mb-6">
              Send an Inquiry
            </h3>

            {submitted ? (
              <div className="p-6 border border-white/30 bg-neutral-950 text-left space-y-4">
                <div className="flex items-center gap-3 text-white">
                  <Check className="w-5 h-5 shrink-0" />
                  <h4 className="text-base font-bold">
                    Inquiry Received by Adambridge Private Limited
                  </h4>
                </div>
                <p className="text-sm font-normal text-neutral-300 leading-relaxed">
                  Thank you for contacting us. Our Valanchery office will review
                  your message and respond via email or telephone shortly. You
                  can also reach us directly at{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-white font-bold underline"
                  >
                    {COMPANY_INFO.email}
                  </a>{' '}
                  or{' '}
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="text-white font-bold underline"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="p-3.5 border border-white/50 bg-neutral-900 text-xs font-bold text-white"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-neutral-950 border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 0000000000"
                      className="w-full px-4 py-3 bg-neutral-950 border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 bg-neutral-950 border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-widest text-neutral-300 mb-2"
                  >
                    Project or Corporate Inquiry
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about garments manufacturing, wholesale inquiries, or our career development programs..."
                    className="w-full px-4 py-3 bg-neutral-950 border border-white/25 text-sm font-normal text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors resize-y"
                  />
                </div>

                <div className="flex items-center justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-bold uppercase tracking-widest bg-white text-black hover:bg-neutral-200 transition-colors duration-150 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
