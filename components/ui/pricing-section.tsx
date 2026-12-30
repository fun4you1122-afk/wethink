"use client";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";
import { cn } from "@/lib/utils";
import type { PlanName } from "@/lib/plans";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

/* No prices here until WeThink has set them. Each plan leads with the size of team
   it is for and asks for a quote. */
const plans: {
  name: PlanName;
  size: string;
  description: string;
  popular: boolean;
  includes: string[];
}[] = [
  {
    name: "Essentials",
    size: "Up to 15 users",
    description: "For small UAE businesses that need reliable IT support and a clear technology roadmap.",
    popular: false,
    includes: [
      "What's included:",
      "IT Helpdesk Support (8×5)",
      "Network & Device Monitoring",
      "Annual Cybersecurity Health Check",
      "Cloud Readiness Assessment",
      "Monthly Reports & Advisory Call",
    ],
  },
  {
    name: "Growth",
    size: "Up to 60 users",
    description: "Managed IT + cloud for scaling teams that want a hands-on technology partner.",
    popular: true,
    includes: [
      "Everything in Essentials, plus:",
      "24×7 Monitoring & Response",
      "Cloud Architecture & Cost Optimisation",
      "Security Hardening & Awareness Training",
      "Quarterly Strategy Workshops",
      "Dedicated Account Manager",
    ],
  },
  {
    name: "Enterprise",
    size: "Any size",
    description: "Tailored transformation programmes for large organisations — scoped and priced per engagement.",
    popular: false,
    includes: [
      "Everything in Growth, plus:",
      "End-to-End Digital Transformation",
      "Custom Software & AI Solutions",
      "ISO 27001 / NESA Compliance Programmes",
      "Multi-Site & Hybrid Infrastructure",
      "Dedicated Engineering Team",
      "Custom SLAs & User Count",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { delay: i * 0.12, duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function PricingSection() {
  return (
    <section className="relative overflow-hidden py-24" style={{ background: 'var(--bg)' }}>
      {/* Soft brand glows */}
      <div
        className="pointer-events-none absolute left-[10%] right-[10%] top-[-10%] w-[80%] h-[80%]"
        style={{
          background: "radial-gradient(circle at center, rgba(20,184,166,0.14) 0%, transparent 65%)",
        }}
      />
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-700 text-xs font-semibold uppercase tracking-widest"
          >
            Monthly Plans
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--text)' }}>
            <VerticalCutReveal
              splitBy="words"
              staggerDuration={0.12}
              staggerFrom="first"
              containerClassName="justify-center"
              transition={{ type: "spring", stiffness: 250, damping: 40 }}
            >
              Plans built for UAE businesses
            </VerticalCutReveal>
          </h2>

          <motion.p
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="max-w-xl mx-auto"
            style={{ color: 'var(--text-muted)' }}
          >
            Choose the level of support you need and we&rsquo;ll send you a quote.
            Most engagements are also available as fixed-scope projects.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              custom={i + 1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
            >
              <Card
                className={cn(
                  "relative h-full overflow-hidden bg-white",
                  plan.popular
                    ? "border-2 border-violet-500/50 shadow-[0px_16px_60px_rgba(20,184,166,0.18)]"
                    : "border border-slate-200 shadow-sm"
                )}
              >
                {plan.popular && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-violet-400 via-violet-500 to-violet-600" />
                )}
                {plan.popular && (
                  <div className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-widest bg-gradient-to-r from-violet-500 to-violet-600 text-white px-2.5 py-1 rounded-full">
                    Most Popular
                  </div>
                )}

                <CardHeader className="text-left pb-4">
                  <h3 className="text-2xl font-bold mb-1" style={{ color: 'var(--text)' }}>{plan.name}</h3>
                  <p className="mt-2 text-3xl font-black md:text-2xl lg:text-3xl" style={{ color: 'var(--text)' }}>{plan.size}</p>
                  <p className="text-sm mt-3 leading-relaxed" style={{ color: 'var(--text-muted)' }}>{plan.description}</p>
                </CardHeader>

                <CardContent className="pt-0">
                  <a
                    href={`/?plan=${plan.name}#contact`}
                    className={cn(
                      "block w-full mb-6 py-3 px-4 rounded-xl text-center text-sm font-semibold transition-all duration-200",
                      plan.popular
                        ? "bg-gradient-to-r from-violet-500 to-violet-600 text-white shadow-md shadow-violet-900/20 hover:opacity-90"
                        : "bg-white border border-slate-300 hover:border-violet-500/60 hover:bg-violet-50/50"
                    )}
                    style={plan.popular ? undefined : { color: 'var(--text)' }}
                  >
                    Request a Quote<span className="sr-only"> for the {plan.name} plan</span>
                  </a>

                  <div className="border-t border-slate-200 pt-5 space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
                      {plan.includes[0]}
                    </p>
                    <ul className="space-y-2.5">
                      {plan.includes.slice(1).map((feature, fi) => (
                        <li key={fi} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-muted)' }}>
                          <Check size={14} className="mt-0.5 shrink-0 text-violet-600" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
