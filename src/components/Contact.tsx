import { Mail, MapPin, Send, Github, Linkedin, AlertCircle, CheckCircle2, ShieldCheck, Copy, Check, Eye } from "lucide-react";
import { useState, useRef, type FormEvent } from "react";
import { validateClientEmail } from "../utils/emailValidator";

// Assembled only on user click so static HTML/DOM scrapers never harvest a plain email string
const EMAIL_PARTS = ["samadpakhtoon09", "gmail", "com"];

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const formStartedAtRef = useRef<number>(Date.now());
  const [revealedEmail, setRevealedEmail] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [alertInfo, setAlertInfo] = useState<{ type: "warning" | "error" | "success" | null; msg: string | null }>({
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
      setAlertInfo({ type: "warning", msg: "Warning: Please enter your name before sending." });
      return false;
    }
    if (!formState.email.trim()) {
      setAlertInfo({ type: "warning", msg: "Warning: Please enter your email address." });
      return false;
    }
    const emailCheck = validateClientEmail(formState.email);
    if (!emailCheck.isValid) {
      setAlertInfo({ type: "warning", msg: `Warning: ${emailCheck.error}` });
      return false;
    }
    if (!formState.message.trim()) {
      setAlertInfo({ type: "warning", msg: "Warning: Please enter your message." });
      return false;
    }
    if (formState.message.length < 10) {
      setAlertInfo({ type: "warning", msg: "Warning: Message must be at least 10 characters long." });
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
          msg: data.message || "Success: Your message has been sent.",
        });
        setFormState({ name: "", email: "", message: "" });
        setHoneypot("");
        formStartedAtRef.current = Date.now();
      } else {
        setAlertInfo({
          type: "error",
          msg: data.error || "Error: Failed to submit message. Please try again.",
        });
      }
    } catch {
      setAlertInfo({
        type: "error",
        msg: "Error: Network issue. Please try again shortly.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-14 sm:py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-mono text-accent font-semibold mb-2">05. Contact &amp; Inquiries</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-primary">
            Let&apos;s Build Together
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-surface/95 overflow-hidden">
          {/* Left 5 Columns: Direct Channels (Scraper-Protected) */}
          <div className="lg:col-span-5 min-w-0 border-b lg:border-b-0 lg:border-r border-hairline p-5 sm:p-8 flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm text-secondary leading-relaxed mb-6">
                Available for remote and on-site software engineering roles, backend API performance work, custom Shopify integrations, and PostgreSQL optimization.
              </p>

              <div className="border border-hairline divide-y divide-hairline bg-canvas/50">
                {/* Click-to-Reveal Protected Email */}
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Mail size={16} className="text-accent shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-muted">Direct Email (Spam-Protected)</p>
                      {revealedEmail ? (
                        <a
                          href={`mailto:${revealedEmail}`}
                          className="text-xs sm:text-sm font-mono font-medium text-accent hover:underline break-all block"
                        >
                          {revealedEmail}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={handleRevealEmail}
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-primary hover:text-accent transition-colors mt-0.5 cursor-pointer"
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
                      className="p-1.5 rounded-sm border border-hairline bg-elevated hover:border-strong text-secondary hover:text-primary transition-colors cursor-pointer shrink-0"
                      aria-label="Copy email address"
                      title="Copy email address"
                    >
                      {copiedEmail ? (
                        <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  )}
                </div>

                {/* Location & Availability */}
                <div className="flex items-center gap-3.5 p-4">
                  <MapPin size={16} className="text-accent shrink-0" />
                  <div>
                    <p className="text-[11px] font-mono text-muted">Location &amp; Availability</p>
                    <p className="text-sm font-medium text-primary">
                      Karachi, Pakistan (Remote &amp; On-Site Ready)
                    </p>
                  </div>
                </div>

                {/* Anti-Spam Assurance */}
                <div className="flex items-center gap-3.5 p-4">
                  <ShieldCheck size={16} className="text-accent shrink-0" />
                  <div>
                    <p className="text-[11px] font-mono text-muted">Inquiry Protection</p>
                    <p className="text-xs text-secondary">
                      Honeypot, timing guard &amp; IP rate-limited direct form
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/ABDLSamaD"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-sm border border-hairline bg-elevated hover:border-strong text-primary text-xs font-medium inline-flex items-center gap-2 transition-colors"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/abdul-samad-421793309"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-sm border border-hairline bg-elevated hover:border-strong text-primary text-xs font-medium inline-flex items-center gap-2 transition-colors"
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right 7 Columns: Direct Message Form with Honeypot */}
          <div className="lg:col-span-7 min-w-0 p-5 sm:p-8">
            <h3 className="text-lg font-bold text-primary mb-1">Send a Direct Message</h3>
            <p className="text-xs text-muted mb-6">
              Prefer the form for fastest response — delivered directly to my inbox without exposing personal details to scrapers.
            </p>

            {alertInfo.msg && (
              <div
                role="alert"
                className={`p-3.5 mb-5 border text-xs flex items-center gap-2.5 ${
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
              {/* Hidden Anti-Spam Honeypot Field (invisible to humans, catches automated bots) */}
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
                  <label className="block text-xs font-mono text-secondary mb-1.5" htmlFor="contact-name">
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
                    placeholder="John Doe"
                    className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-elevated/50 text-sm text-primary placeholder:text-muted focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-secondary mb-1.5" htmlFor="contact-email">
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
                    placeholder="john@company.com"
                    className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-elevated/50 text-sm text-primary placeholder:text-muted focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-secondary mb-1.5" htmlFor="contact-message">
                  Message / Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formState.message}
                  onChange={(e) => {
                    setFormState({ ...formState, message: e.target.value });
                    if (alertInfo.msg) setAlertInfo({ type: null, msg: null });
                  }}
                  placeholder="Describe your role, backend challenge, or technical inquiry..."
                  className="w-full px-3.5 py-2.5 rounded-sm border border-hairline bg-elevated/50 text-sm text-primary placeholder:text-muted focus:border-accent focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-contrast text-xs font-semibold inline-flex items-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Send size={14} />
                  <span>{loading ? "Sending..." : "Send Message"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFormState({ name: "", email: "", message: "" });
                    setAlertInfo({ type: null, msg: null });
                  }}
                  className="px-4 py-2.5 rounded-sm border border-hairline bg-elevated hover:border-strong text-secondary hover:text-primary text-xs font-medium transition-colors cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
