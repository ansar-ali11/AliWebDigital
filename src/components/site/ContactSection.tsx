import { useState } from "react";
import emailjs from "@emailjs/browser";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Loader2 } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  projectType: z.string().min(1, "Choose a project type"),
  message: z.string().trim().min(10, "Tell us a bit more").max(2000),
});

type FormValues = z.infer<typeof schema>;

const projectTypes = [
  "Web Development",
  "Portfolio Website",
  "Business Website",
  "Admin Panel",
  "UI / UX Design",
  "Branding",
  "Other",
];

const EASE = [0.16, 1, 0.3, 1] as const;

export function ContactSection() {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: values.name,
          email: values.email,
          phone: values.phone || "Not Provided",
          projectType: values.projectType,
          message: values.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast.success("Message sent successfully!");
      reset();
    } catch (error: any) {
      console.error("FULL ERROR:", error);
      if (error?.text) console.error("EmailJS Message:", error.text);
      toast.error("Failed to send message");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-navy text-white relative overflow-hidden" id="contact">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute top-0 right-0 size-[600px] rounded-full bg-electric/5 blur-[120px] translate-x-1/3 -translate-y-1/3" />
      <div className="pointer-events-none absolute bottom-0 left-0 size-[400px] rounded-full bg-electric/5 blur-[100px] -translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 grid lg:grid-cols-12 gap-16 lg:gap-20">
        
        {/* Left Side: Info */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="lg:col-span-5"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-electric" />
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-electric">
              Contact Us
            </p>
          </div>

          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-[-0.02em] leading-[1.05] mb-6">
            Start a <span className="text-electric">project</span>.
          </h2>

          <p className="text-white/60 text-base md:text-lg leading-relaxed mb-12 max-w-md font-light">
            Tell us about your goals, timeline, and budget. We'll reply within
            one business day with next steps and a clear path forward.
          </p>

          <ul className="space-y-4">
            <li>
              <a
                href="mailto:aliwebdigital11@gmail.com"
                className="group flex items-center gap-5 p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-300"
              >
                <span className="grid size-12 place-items-center rounded-full bg-navy border border-white/10 text-electric group-hover:scale-105 transition-transform duration-300 shrink-0">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/40 mb-1">Email</p>
                  <p className="text-sm font-medium text-white/90 group-hover:text-electric transition-colors">aliwebdigital11@gmail.com</p>
                </div>
              </a>
            </li>

           

            <li className="group flex items-start gap-5 p-4 rounded-2xl border border-white/5 bg-white/[0.02]">
              <span className="grid size-12 place-items-center rounded-full bg-navy border border-white/10 text-electric shrink-0 mt-1">
                <MapPin size={18} />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/40 mb-1">Location</p>
                <p className="text-sm font-medium text-white/90 mb-1">Mohammad Ansar Ali (Owner)</p>
                <p className="text-sm text-white/50 leading-relaxed">
                  Kakinada,<br />
                  Andhra Pradesh - 533006, India
                </p>
              </div>
            </li>
          </ul>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          className="lg:col-span-7"
        >
          <div className="p-8 md:p-10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm shadow-2xl">
            <form onSubmit={handleSubmit(onSubmit)} className="grid sm:grid-cols-2 gap-x-6 gap-y-7">
              
              <Field label="Full Name" error={errors.name?.message}>
                <input
                  type="text"
                  placeholder="John Doe"
                  {...register("name")}
                  className="w-full bg-navy/50 rounded-xl px-4 py-3.5 text-sm border border-white/10 focus:border-electric focus:ring-1 focus:ring-electric outline-none text-white placeholder:text-white/20 transition-all duration-300"
                />
              </Field>

              <Field label="Email" error={errors.email?.message}>
                <input
                  type="email"
                  placeholder="john@company.com"
                  {...register("email")}
                  className="w-full bg-navy/50 rounded-xl px-4 py-3.5 text-sm border border-white/10 focus:border-electric focus:ring-1 focus:ring-electric outline-none text-white placeholder:text-white/20 transition-all duration-300"
                />
              </Field>

              <Field label="Phone (Optional)" error={errors.phone?.message}>
                <input
                  type="tel"
                  placeholder="+91 00000 00000"
                  {...register("phone")}
                  className="w-full bg-navy/50 rounded-xl px-4 py-3.5 text-sm border border-white/10 focus:border-electric focus:ring-1 focus:ring-electric outline-none text-white placeholder:text-white/20 transition-all duration-300"
                />
              </Field>

              <Field label="Project Type" error={errors.projectType?.message}>
                <select
                  {...register("projectType")}
                  defaultValue=""
                  className="w-full bg-navy/50 rounded-xl px-4 py-3.5 text-sm border border-white/10 focus:border-electric focus:ring-1 focus:ring-electric outline-none text-white transition-all duration-300 appearance-none cursor-pointer"
                  style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%236b7280%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem top 50%', backgroundSize: '0.65rem auto' }}
                >
                  <option value="" disabled className="bg-navy text-white/50">
                    Select a service...
                  </option>
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-navy text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Message" error={errors.message?.message} className="sm:col-span-2">
                <textarea
                  rows={5}
                  placeholder="Tell us about your project, goals, and timeline..."
                  {...register("message")}
                  className="w-full bg-navy/50 rounded-xl px-4 py-3.5 text-sm border border-white/10 focus:border-electric focus:ring-1 focus:ring-electric outline-none text-white placeholder:text-white/20 transition-all duration-300 resize-none"
                />
              </Field>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-electric text-white text-xs font-bold uppercase tracking-[0.16em] rounded-full hover:bg-white hover:text-navy transition-all duration-300 shadow-[0_0_40px_-10px_rgba(43,127,255,0.5)] hover:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      Sending...
                      <Loader2 size={16} className="animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Inquiry
                      <Send size={15} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className ?? ""}>
      <label className="text-[11px] font-bold uppercase tracking-[0.15em] text-white/50 block mb-2">
        {label}
      </label>
      {children}
      {error && (
        <p className="text-[11px] text-red-400 mt-1.5 font-medium">
          {error}
        </p>
      )}
    </div>
  );
}