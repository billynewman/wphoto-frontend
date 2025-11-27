"use client";

import { Container } from "@/components/ui/Container";
import { Metadata } from "next";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', email: '', phone: '', service: '', date: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <main className="min-h-screen bg-[#1a1b26] py-12">
      <Container>
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-[#c0caf5] mb-4">
              Get in Touch
            </h1>
            <p className="text-[#9aa5ce] text-lg">
              Let&apos;s discuss your photography needs and bring your vision to life
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-[#c0caf5] font-medium mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#24283b] border border-[#414868] rounded-lg text-[#c0caf5] focus:outline-none focus:border-[#7aa2f7] focus:ring-1 focus:ring-[#7aa2f7] transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-[#c0caf5] font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#24283b] border border-[#414868] rounded-lg text-[#c0caf5] focus:outline-none focus:border-[#7aa2f7] focus:ring-1 focus:ring-[#7aa2f7] transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-[#c0caf5] font-medium mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#24283b] border border-[#414868] rounded-lg text-[#c0caf5] focus:outline-none focus:border-[#7aa2f7] focus:ring-1 focus:ring-[#7aa2f7] transition-all"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-[#c0caf5] font-medium mb-2">
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#24283b] border border-[#414868] rounded-lg text-[#c0caf5] focus:outline-none focus:border-[#7aa2f7] focus:ring-1 focus:ring-[#7aa2f7] transition-all"
                  >
                    <option value="">Select a service...</option>
                    <option value="wedding">Wedding Photography</option>
                    <option value="portrait">Portrait Session</option>
                    <option value="commercial">Commercial Project</option>
                    <option value="event">Event Coverage</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="date" className="block text-[#c0caf5] font-medium mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#24283b] border border-[#414868] rounded-lg text-[#c0caf5] focus:outline-none focus:border-[#7aa2f7] focus:ring-1 focus:ring-[#7aa2f7] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-[#c0caf5] font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 bg-[#24283b] border border-[#414868] rounded-lg text-[#c0caf5] focus:outline-none focus:border-[#7aa2f7] focus:ring-1 focus:ring-[#7aa2f7] transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-8 py-4 bg-[#7aa2f7] text-white font-medium rounded-lg hover:bg-[#89b4f8] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>

                {submitStatus === 'success' && (
                  <div className="p-4 bg-[#9ece6a]/10 border border-[#9ece6a] rounded-lg text-[#9ece6a]">
                    ✓ Message sent successfully! We&apos;ll get back to you soon.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="p-4 bg-[#f7768e]/10 border border-[#f7768e] rounded-lg text-[#f7768e]">
                    ✗ Something went wrong. Please try again.
                  </div>
                )}
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-[#c0caf5] mb-6">
                  Studio Information
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-[#7aa2f7] font-medium mb-2">📍 Location</h3>
                    <p className="text-[#9aa5ce]">
                      123 Photography Lane<br />
                      Creative District<br />
                      San Francisco, CA 94102
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[#7aa2f7] font-medium mb-2">📧 Email</h3>
                    <a href="mailto:hello@wphoto.studio" className="text-[#9aa5ce] hover:text-[#7aa2f7] transition-colors">
                      hello@wphoto.studio
                    </a>
                  </div>

                  <div>
                    <h3 className="text-[#7aa2f7] font-medium mb-2">📞 Phone</h3>
                    <a href="tel:+15551234567" className="text-[#9aa5ce] hover:text-[#7aa2f7] transition-colors">
                      (555) 123-4567
                    </a>
                  </div>

                  <div>
                    <h3 className="text-[#7aa2f7] font-medium mb-2">🕐 Hours</h3>
                    <p className="text-[#9aa5ce]">
                      Monday - Friday: 9am - 6pm<br />
                      Saturday: 10am - 4pm<br />
                      Sunday: By appointment
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#24283b] border border-[#414868] rounded-lg p-6">
                <h3 className="text-lg font-bold text-[#c0caf5] mb-4">
                  What to Expect
                </h3>
                <ul className="space-y-3 text-[#9aa5ce]">
                  <li className="flex">
                    <span className="text-[#7aa2f7] mr-2">✓</span>
                    <span>Response within 24 hours</span>
                  </li>
                  <li className="flex">
                    <span className="text-[#7aa2f7] mr-2">✓</span>
                    <span>Free consultation call</span>
                  </li>
                  <li className="flex">
                    <span className="text-[#7aa2f7] mr-2">✓</span>
                    <span>Custom quote based on your needs</span>
                  </li>
                  <li className="flex">
                    <span className="text-[#7aa2f7] mr-2">✓</span>
                    <span>Flexible scheduling options</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
