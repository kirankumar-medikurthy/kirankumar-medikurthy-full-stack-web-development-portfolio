import React, { useState } from "react";
import emailjs from "emailjs-com";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Github,
  Linkedin,
  ExternalLink,
  Loader2,
  ArrowUpRight,
} from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmissionStatus = "idle" | "success" | "error";

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus>("idle");

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "kirankumarmedikurthy@gmail.com",
      href: "mailto:kirankumarmedikurthy@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-6300864688",
      href: "tel:+916300864688",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Bengaluru, India",
      href: "https://maps.google.com/?q=Bengaluru,India",
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/kirankumar-medikurthy",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/kirankumar-medikurthy",
      label: "LinkedIn",
    },
    {
      icon: ExternalLink,
      href: "https://kirankumar-medikurthy-portfolio.vercel.app/",
      label: "Portfolio",
    },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (submissionStatus !== "idle") {
      setSubmissionStatus("idle");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS configuration is missing.");
      setSubmissionStatus("error");
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus("idle");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        publicKey,
      );

      setFormData(initialFormData);
      setSubmissionStatus("success");
    } catch (error: unknown) {
      console.error("EmailJS error:", error);
      setSubmissionStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-950 py-24 sm:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section heading */}
        <div className="mb-16 max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-indigo-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-400">
              Get in touch
            </span>
          </div>

          <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's build something
            <span className="block text-slate-500">meaningful together.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Have an opportunity, a technical challenge, or an interesting idea?
            I'd be happy to connect and explore how I can contribute.
          </p>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          {/* Contact form */}
          <div>
            <div className="mb-8">
              <div className="mb-3 flex items-center gap-2 text-indigo-400">
                <Mail size={17} />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  Send a message
                </span>
              </div>

              <h3 className="text-2xl font-semibold text-white">
                Start a conversation
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Fill in the details below and I'll get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name and Email */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Your name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    maxLength={100}
                    className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Email address
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    maxLength={254}
                    className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Job opportunity / Collaboration"
                  required
                  maxLength={150}
                  className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me what you'd like to discuss..."
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={5}
                  className="w-full resize-y rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3.5 text-sm leading-7 text-white outline-none transition placeholder:text-slate-600 hover:border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>

              {/* Submission feedback */}
              <div aria-live="polite" aria-atomic="true">
                {submissionStatus === "success" && (
                  <div className="flex items-start gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-emerald-400"
                    />
                    <div>
                      <p className="text-sm font-medium text-emerald-400">
                        Message sent successfully!
                      </p>
                      <p className="mt-1 text-xs leading-5 text-slate-400">
                        Thank you for reaching out. I'll get back to you soon.
                      </p>
                    </div>
                  </div>
                )}

                {submissionStatus === "error" && (
                  <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4">
                    <p className="text-sm font-medium text-red-400">
                      Unable to send your message.
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Please try again or email me directly.
                    </p>
                  </div>
                )}
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-indigo-500 px-6 py-4 text-sm font-semibold text-white transition-all duration-200 hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending message...
                  </>
                ) : (
                  <>
                    Send message
                    <Send
                      size={17}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact information */}
          <aside className="flex flex-col">
            <div className="border-t border-slate-800 pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Contact information
              </p>

              <div className="mt-7 space-y-7">
                {contactInfo.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="group flex items-start gap-4"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-indigo-400 transition-colors group-hover:border-indigo-500/40 group-hover:bg-indigo-500/10">
                        <Icon size={19} />
                      </div>

                      <div className="min-w-0 flex-1 pt-0.5">
                        <p className="text-xs text-slate-500">{item.label}</p>

                        <p className="mt-1 break-words text-sm font-medium text-slate-200 transition-colors group-hover:text-indigo-400">
                          {item.value}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={16}
                        className="mt-1 shrink-0 text-slate-600 transition-colors group-hover:text-indigo-400"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Social links */}
            <div className="mt-12 border-t border-slate-800 pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Find me online
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit my ${social.label} profile`}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-indigo-500/40 hover:text-indigo-400"
                    >
                      <Icon size={17} />
                      {social.label}
                      <ArrowUpRight size={14} className="text-slate-500" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability */}
            <div className="mt-12 border-l-2 border-indigo-500/70 pl-5">
              <p className="text-sm font-semibold text-white">
                Open to full-time opportunities
              </p>

              <p className="mt-2 max-w-sm text-sm leading-7 text-slate-400">
                Interested in React and Java / Spring Boot full-stack
                engineering roles, building scalable products and solving
                meaningful engineering problems.
              </p>
            </div>

            {/* Direct email */}
            <div className="mt-auto pt-14">
              <p className="text-sm text-slate-500">Have something in mind?</p>

              <a
                href="mailto:kirankumarmedikurthy@gmail.com"
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300"
              >
                Let's talk
                <ArrowUpRight size={16} />
              </a>
            </div>
          </aside>
        </div>

        {/* Footer */}
        <div className="mt-20 border-t border-slate-800 pt-6">
          <p className="text-center text-xs text-slate-600">
            Designed and built with React, TypeScript and Tailwind CSS.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
