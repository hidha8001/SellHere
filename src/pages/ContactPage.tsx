import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { SHOWROOM_LOCATIONS } from '../data/content';

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General enquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="animate-fade-up min-h-[calc(100vh-4rem)] bg-[#E9DDF5]">
      <div className="border-b border-[#CBB8E0] bg-[#DDD0EE]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wide text-[#967238]">Get in touch</p>
          <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-[#0B192C] sm:text-4xl">
            Contact SellHere
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
            Have a question about a listing, financing estimate, or showroom schedule? Explore the
            demo contact form below or visit our FAQ page.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Demo Form */}
          <div className="border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-2xl font-semibold text-[#0B192C]">Send a message</h2>

            <div className="mt-4 border border-[#B89352]/40 bg-[#F4ECE0]/60 px-4 py-3 text-xs leading-relaxed text-[#0B192C]">
              <strong>Demo form:</strong> SellHere is a static website with no backend server.
              Submitting this form only shows a local confirmation preview — nothing is sent or
              stored externally.
            </div>

            {submitted ? (
              <div className="mt-8 border-t border-slate-100 pt-8 text-center">
                <h3 className="text-xl font-semibold text-[#0B192C]">Demo submission preview</h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                  Thank you for trying the contact form. Your message regarding{' '}
                  <strong>{topic}</strong> was <strong>not</strong> sent anywhere because this is a
                  static demo site.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 inline-flex min-h-[42px] items-center justify-center border border-[#0B192C] px-6 text-sm font-semibold text-[#0B192C] hover:bg-[#0B192C] hover:text-white"
                >
                  Return to form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 min-h-[44px] w-full border border-slate-300 px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 min-h-[44px] w-full border border-slate-300 px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full border border-slate-300 bg-white px-3 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                  >
                    <option value="General enquiry">General enquiry</option>
                    <option value="Vehicle availability">Vehicle availability</option>
                    <option value="Test drive scheduling">Test drive scheduling</option>
                    <option value="EMI & financing estimate">EMI &amp; financing estimate</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question here..."
                    className="mt-1.5 w-full border border-slate-300 px-3 py-2.5 text-sm text-[#0B192C] focus:border-[#0B192C] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center bg-[#0B192C] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#132844]"
                >
                  Preview demo message
                </button>
              </form>
            )}
          </div>

          {/* Showroom Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-semibold text-[#0B192C]">Sample showrooms</h2>
              <div className="mt-5 divide-y divide-slate-100">
                {SHOWROOM_LOCATIONS.map((loc) => (
                  <div key={loc.city} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#0B192C]">
                      {loc.city}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{loc.address}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {loc.hours} · <span className="tabular-nums">{loc.phone}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-slate-200 bg-white p-6">
              <h2 className="text-xl font-semibold text-[#0B192C]">Looking for quick answers?</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Read how inspections, localStorage saving, EMI estimates, and demo forms work on
                SellHere.
              </p>
              <Link
                to="/faq"
                className="mt-4 inline-flex min-h-[40px] items-center justify-center border border-[#0B192C] px-5 text-xs font-semibold text-[#0B192C] transition-colors hover:bg-[#0B192C] hover:text-white"
              >
                Open FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
