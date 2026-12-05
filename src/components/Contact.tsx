import {
  Mail,
  MapPin,
  Send,
  Github,
  Linkedin,
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  Eye,
} from "lucide-react";
import { useState, useRef, type FormEvent } from "react";
import { motion } from "motion/react";
import { validateClientEmail } from "../utils/emailValidator";

const EMAIL_PARTS = ["samadpakhtoon09", "gmail", "com"];

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const formStartedAtRef = useRef<number>(Date.now());
  const [revealedEmail, setRevealedEmail] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [alertInfo, setAlertInfo] = useState<{
    type: "warning" | "error" | "success" | null;
    msg: string | null;
  }>({
    type: null,
    msg: null,
  });
  const [loading, setLoading] = useState(false);

  const handleRevealEmail = () => {
    setRevealedEmail(`${EMAIL_PARTS[0]}@${EMAIL_PARTS[1]}.${EMAIL_PARTS[2]}`);
  };

  const handleCopyEmail = () => {
    if (!revealedEmail) return;
    navigator.clipboard.writeText(revealedEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const validate = () => {
    if (!formState.name.trim()) {
      setAlertInfo({ type: "warning", msg: "Please enter your name before sending." });
      return false;
    }
    if (!formState.email.trim()) {
      setAlertInfo({ type: "warning", msg: "Please enter your email address." });
      return false;
    }
    const emailCheck = validateClientEmail(formState.email);
    if (!emailCheck.isValid) {
      setAlertInfo({ type: "warning", msg: emailCheck.error || "Please enter a valid email address." });
      return false;
    }
    if (!formState.message.trim()) {
      setAlertInfo({ type: "warning", msg: "Please write a brief message before sending." });
      return false;
    }
    if (formState.message.length < 10) {
      setAlertInfo({ type: "warning", msg: "Message must be at least 10 characters long." });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setAlertInfo({ type: null, msg: null });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formState,
          website: honeypot,
          formStartedAt: formStartedAtRef.current,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        setAlertInfo({
          type: "success",
          msg: data.message || "Your message has been sent. I will reply shortly.",
        });
        setFormState({ name: "", email: "", message: "" });
        setHoneypot("");
        formStartedAtRef.current = Date.now();
      } else {
        setAlertInfo({
          type: "error",
          msg: data.error || "Failed to send message. Please try again.",
        });
      }
    } catch {
      setAlertInfo({
        type: "error",
        msg: "Network issue. Please try again shortly.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="w-full py-16 sm:py-24">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-mono font-semibold text-[var(--secondary-bright)] mb-2">05. Get in Touch</p>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-primary"
          >
            Let&apos;s Work Together
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Left 5 Columns */}
          <div className="lg:col-span-5 min-w-0 rounded-2xl border border-hairline bg-surface/90 backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="text-sm sm:text-base text-secondary leading-relaxed">
                Open to remote and on-site backend-focused full-stack engineering roles, PERN / MERN &amp; TypeScript
                product development, and Shopify app collaborations.
              </p>

              <div className="space-y-4 pt-2">
                <div className="rounded-xl border border-hairline bg-elevated/60 p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Mail size={16} className="text-accent shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-secondary">Direct Email</p>
                      {revealedEmail ? (
                        <a
                          href={`mailto:${revealedEmail}`}
                          className="text-xs sm:text-sm font-mono font-medium text-accent hover:underline break-all block mt-0.5"
                        >
                          {revealedEmail}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={handleRevealEmail}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:text-accent transition-colors mt-0.5 cursor-pointer"
                        >
                          <Eye size={13} className="text-accent" />
                          <span>Click to reveal email</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {revealedEmail && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="w-9 h-9 rounded-lg border border-hairline bg-surface hover:border-strong text-secondary hover:text-primary flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      aria-label="Copy email address"
                      title="Copy email address"
                    >
                      {copiedEmail ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                    </button>
                  )}
                </div>

                <div className="rounded-xl border border-hairline bg-elevated/60 p-4 flex items-center gap-3.5">
                  <MapPin size={16} className="text-[var(--secondary-bright)] shrink-0" />
                  <div>
                    <p className="text-xs font-mono text-secondary">Location &amp; Availability</p>
                    <p className="text-sm font-medium text-primary mt-0.5">
                      Karachi, Pakistan · Remote &amp; On-Site
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-hairline">
              <a
                href="https://github.com/ABDLSamaD"
                target="_blank"
                rel="noreferrer"
                className="min-h-[42px] px-4 py-2 rounded-xl border border-hairline bg-elevated/60 hover:border-strong text-primary text-xs font-medium inline-flex items-center gap-2 transition-colors"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/abdul-samad-421793309"
                target="_blank"
                rel="noreferrer"
                className="min-h-[42px] px-4 py-2 rounded-xl border border-hairline bg-elevated/60 hover:border-strong text-primary text-xs font-medium inline-flex items-center gap-2 transition-colors"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right 7 Columns: Protected Form */}
          <div className="lg:col-span-7 min-w-0 rounded-2xl border border-hairline bg-surface/90 backdrop-blur-sm p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-primary mb-1">Send a Message</h3>
            <p className="text-sm text-secondary mb-6">
              Share your role, technical inquiry, or project details — delivered directly to my inbox.
            </p>

            {alertInfo.msg && (
              <div
                role="alert"
                className={`p-4 mb-5 rounded-xl border text-xs sm:text-sm flex items-center gap-2.5 ${
                  alertInfo.type === "success"
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : alertInfo.type === "warning"
                    ? "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300"
                    : "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
                }`}
              >
                {alertInfo.type === "success" ? (
                  <CheckCircle2 size={16} className="shrink-0" />
                ) : (
                  <AlertCircle size={16} className="shrink-0" />
                )}
                <span className="font-medium">{alertInfo.msg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field blank</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1.5" htmlFor="contact-name">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => {
                      setFormState({ ...formState, name: e.target.value });
                      if (alertInfo.msg) setAlertInfo({ type: null, msg: null });
                    }}
                    placeholder="Alex Rivera"
                    className="w-full px-4 py-3 rounded-xl border border-hairline bg-elevated/60 text-sm text-primary placeholder:text-muted focus:border-accent focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-secondary mb-1.5" htmlFor="contact-email">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => {
                      setFormState({ ...formState, email: e.target.value });
                      if (alertInfo.msg) setAlertInfo({ type: null, msg: null });
                    }}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-hairline bg-elevated/60 text-sm text-primary placeholder:text-muted focus:border-accent focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formState.message}
                  onChange={(e) => {
                    setFormState({ ...formState, message: e.target.value });
                    if (alertInfo.msg) setAlertInfo({ type: null, msg: null });
                  }}
                  placeholder="Tell me about the role or project you'd like to discuss..."
                  className="w-full px-4 py-3 rounded-xl border border-hairline bg-elevated/60 text-sm text-primary placeholder:text-muted focus:border-accent focus:outline-none resize-none transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="min-h-[46px] px-6 py-2.5 rounded-xl bg-accent-solid hover:bg-accent-hover text-accent-contrast text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50 cursor-pointer"
                >
                  <Send size={15} />
                  <span>{loading ? "Sending..." : "Send Message"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFormState({ name: "", email: "", message: "" });
                    setAlertInfo({ type: null, msg: null });
                  }}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl border border-hairline bg-elevated/50 hover:border-strong text-secondary hover:text-primary text-sm font-medium transition-colors cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
