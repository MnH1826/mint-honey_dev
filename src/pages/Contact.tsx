
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import emailjs from "@emailjs/browser";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+27 21 879 0592"],
  },
  {
    icon: Mail,
    title: "Email",
    details: [
      "info@mintandhoney.co.za",
      "reception@mintandhoney.co.za",
    ],
  },
  {
    icon: MapPin,
    title: "Address",
    details: [
      "Mint And Honey (Pty) Ltd",
      "30 Charles Matthews Street, Atlantis Industrial, WC, SA, 7349",
      "South Africa",
    ],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: [
      "Monday - Friday: 8am - 4pm",
      "Saturday: Closed",
      "Sunday: Closed",
    ],
  },
];

const subjectOptions = [
  { value: "general", label: "General Inquiry" },
  { value: "bulk", label: "Bulk Orders" },
  { value: "partnership", label: "Partnership Opportunity" },
  { value: "support", label: "Customer Support" },
  { value: "other", label: "Other" },
];

const Contact = memo(() => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (!formRef.current) return;

      setIsSubmitting(true);

      try {
        const formData = new FormData(formRef.current);

        const data = {
          firstName: formData.get("firstName") as string,
          lastName: formData.get("lastName") as string,
          email: formData.get("email") as string,
          phone: formData.get("phone") as string,
          subject: formData.get("subject") as string,
          message: formData.get("message") as string,
          date: new Date().toLocaleDateString("en-ZA", {
            year: "numeric",
            month: "long",
            day: "numeric",
          }),
          time: new Date().toLocaleTimeString("en-ZA", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }),
        };

        const result = await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_CONTACT_TEAM_TEMPLATE,
          data,
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        );

        if (result.status === 200) {
          setSubmitted(true);
          formRef.current.reset();
        } else {
          alert("Something went wrong. Please try again.");
        }
      } catch (error) {
        console.error("Email error:", error);
        alert("Something went wrong. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    },
    []
  );

  return (
    <main className="min-h-screen bg-background">
      {/* Page introduction */}
      <section className="border-b border-border bg-background">
        <div className="container mx-auto px-4 pb-7 pt-28 sm:pb-8 sm:pt-32">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-honey" />
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Mint & Honey Nourish
              </span>
            </div>

            <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Get In Touch
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Have questions about our products, need a quote, or want
              to discuss a partnership? We'd love to hear from you.
              Get in touch with our team.
            </p>
          </div>
        </div>
      </section>

      {/* Main contact content */}
      <section className="container mx-auto px-4 py-8 sm:py-10">
        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">

          {/* Contact form */}
          <div className="border border-border bg-card p-5 sm:p-6 lg:p-7">
            <div className="mb-5 border-b border-border pb-4">
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-mint-dark">
                Send an enquiry
              </span>

              <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
                Send Us a Message
              </h2>

              <p className="mt-2 text-sm leading-5 text-muted-foreground">
                Complete the form and our team will get back to you.
              </p>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-light">
                  <CheckCircle className="h-8 w-8 text-mint" />
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Message Sent!
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Thank you for contacting us. We'll get back to you
                    as soon as possible.
                  </p>
                </div>

                <Button
                  variant="mint"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 rounded-none"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                ref={formRef}
                className="space-y-3.5"
                onSubmit={handleSubmit}
              >
                {/* Name fields */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      placeholder="John"
                      required
                      autoComplete="given-name"
                      className="h-10"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      placeholder="Doe"
                      required
                      autoComplete="family-name"
                      className="h-10"
                    />
                  </div>
                </div>

                {/* Email and phone */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      required
                      autoComplete="email"
                      className="h-10"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+27 21 123 4567"
                      autoComplete="tel"
                      className="h-10"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <Label htmlFor="subject">Subject *</Label>

                  <select
                    id="subject"
                    name="subject"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    required
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a subject...
                    </option>

                    {subjectOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.label}
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <Label htmlFor="message">Message *</Label>

                  <Textarea
                    id="message"
                    name="message"
                    placeholder="How can we help you?"
                    rows={3}
                    required
                    className="min-h-[76px] resize-y"
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  variant="mint"
                  size="lg"
                  className="h-11 w-full gap-2 rounded-none text-xs font-semibold uppercase tracking-wider"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <ArrowRight className="h-4 w-4" />
                </Button>

                <p className="text-center text-[10px] leading-4 text-muted-foreground">
                  Your enquiry will be sent directly to our team.
                </p>
              </form>
            )}
          </div>

          {/* Contact information */}
          <div className="space-y-6">
            <div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-mint-dark">
                Find our details
              </span>

              <h2 className="mt-3 font-display text-2xl font-semibold text-foreground sm:text-3xl">
                We'd Love to Hear From You
              </h2>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Reach out to us through any of the channels below.
                Our team is ready to assist with your enquiries.
              </p>
            </div>

            {/* Contact details */}
            <div className="grid gap-3 sm:grid-cols-2">
              {contactInfo.map((info) => (
                <div
                  key={info.title}
                  className="border border-border bg-card p-5 transition-colors duration-200 hover:border-mint/50"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center bg-mint-light">
                    <info.icon className="h-5 w-5 text-mint-dark" />
                  </div>

                  <h3 className="mb-2 font-display text-base font-semibold text-foreground">
                    {info.title}
                  </h3>

                  <div className="space-y-1">
                    {info.details.map((detail) => (
                      <p
                        key={detail}
                        className="break-words text-xs leading-5 text-muted-foreground"
                      >
                        {detail}
                      </p>
                    ))}
                  </div>

                  {info.title === "Phone" && (
                    <a
                      href="tel:+27218790592"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-mint-dark hover:text-foreground"
                    >
                      Call us
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}

                  {info.title === "Email" && (
                    <a
                      href="mailto:info@mintandhoney.co.za"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-mint-dark hover:text-foreground"
                    >
                      Send an email
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="overflow-hidden border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <div>
                  <h3 className="font-display text-base font-semibold text-foreground">
                    Find Our Location
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Atlantis Industrial, Western Cape
                  </p>
                </div>

                <MapPin className="h-5 w-5 text-mint-dark" />
              </div>

              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d392.5395960415705!2d18.487124200989577!3d-33.58860002446017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dccedde87f869bd%3A0xa6fc582a3a52c2c6!2z4oCL4oCL4oCLUmVzb2x1eCBBZnJpY2EgKFB0eSkgTHRk!5e1!3m2!1sen!2sza!4v1770725780273!5m2!1sen!2sza"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mint & Honey Location"
              />
            </div>

            {/* Direct assistance */}
            <div className="border border-honey/30 bg-honey-light/40 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white">
                  <Phone className="h-5 w-5 text-honey-dark" />
                </div>

                <div>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-honey-dark">
                    Direct assistance
                  </span>

                  <h3 className="mt-2 font-display text-lg font-semibold text-foreground">
                    Need Immediate Assistance?
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Our team is available during business hours to
                    help with your enquiries.
                  </p>

                  <Button
                    variant="honey"
                    asChild
                    className="mt-4 rounded-none"
                  >
                    <a href="tel:+27218790592">
                      <Phone className="mr-2 h-4 w-4" />
                      Call +27 21 879 0592
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Bulk orders link */}
            <div className="flex flex-col justify-between gap-3 border-t border-border pt-5 sm:flex-row sm:items-center">
              <p className="text-sm text-muted-foreground">
                Looking for large-scale or institutional supply?
              </p>

              <Link
                to="/bulk-orders"
                className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mint-dark hover:text-foreground"
              >
                Bulk order enquiries
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
});

Contact.displayName = "Contact";

export default Contact;
