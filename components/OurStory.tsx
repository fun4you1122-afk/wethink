'use client';

import FlowArt, { FlowSection } from '@/components/ui/story-scroll';

/* Each sheet takes one pastel from the logo's own colours, with ink of the
   same hue. ink: headline, soft: running text, line: rules. */
const TONES = {
  lavender: { '--sheet': '#EBE2FF', '--ink': '#5B21B6', '--soft': '#40306B', '--line': 'rgba(91, 33, 182, 0.2)' },
  aqua: { '--sheet': '#D0F0F1', '--ink': '#0A5560', '--soft': '#274C52', '--line': 'rgba(10, 85, 96, 0.2)' },
  blue: { '--sheet': '#DAE5FF', '--ink': '#27409A', '--soft': '#33406D', '--line': 'rgba(39, 64, 154, 0.2)' },
  violet: { '--sheet': '#E0D2FF', '--ink': '#4E11BB', '--soft': '#3D2C69', '--line': 'rgba(78, 17, 187, 0.22)' },
  white: { '--sheet': '#FFFFFF', '--ink': '#6D28D9', '--soft': '#4B5563', '--line': 'rgba(109, 40, 217, 0.18)' },
}

const sheet = (tone: keyof typeof TONES) =>
  ({
    ...TONES[tone],
    // daylight from the top right, so the sheet isn't flat
    background: 'radial-gradient(ellipse 75% 60% at 92% 4%, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0) 100%), var(--sheet)',
    color: 'var(--ink)',
    // lifts the turning sheet off the one below it
    boxShadow: '0 0 44px rgba(76, 29, 149, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
  }) as React.CSSProperties

export default function OurStory() {
  return (
    <FlowArt aria-label="WeThink Story">

      {/* 01 — Who We Are */}
      <FlowSection
        aria-label="Who We Are"
        style={sheet('lavender')}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em]">01 — Who We Are</p>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div>
          <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-bold leading-[0.85] uppercase tracking-tight">
            Think
            <br />
            Plan
            <br />
            Grow
          </h2>
        </div>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <p className="mt-auto max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed text-[color:var(--soft)]">
          Founded in Abu Dhabi in 2019, WeThink is a full-spectrum IT consulting firm built for
          enterprises that refuse to stand still. We don't just advise — we execute, deliver, and stay
          accountable until you win.
        </p>
      </FlowSection>

      {/* 02 — What We Do */}
      <FlowSection
        aria-label="What We Do"
        style={sheet('aqua')}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em]">02 — What We Do</p>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div>
          <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-bold leading-[0.85] uppercase tracking-tight">
            End
            <br />
            To
            <br />
            End
          </h2>
        </div>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed text-[color:var(--soft)]">
          From cloud architecture to custom software — we cover every dimension of your digital stack
          so you never have to stitch together a dozen vendors.
        </p>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Cloud & Infrastructure</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Multi-cloud architecture, migration, and 24/7 managed operations on AWS, Azure, and GCP.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Cybersecurity</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Zero-trust frameworks, SOC monitoring, penetration testing, and ISO 27001 compliance.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Custom Software</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Bespoke web, mobile, and AI-powered platforms engineered for UAE market realities.
            </p>
          </div>
        </div>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Digital Transformation &amp; AI</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Practical AI, automation and digital solutions that improve efficiency, agility and service delivery.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Strategy &amp; Optimization</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Set direction, prioritise improvements and translate insight into practical execution plans.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">Data &amp; Decision Intelligence</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Dashboards, KPI frameworks and reporting that turn information into better decisions.
            </p>
          </div>
        </div>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <p className="mt-auto ml-auto max-w-[50ch] text-right text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed text-[color:var(--soft)]">
          One partner. Every layer of your digital business covered.
        </p>
      </FlowSection>

      {/* 03 — How We Work */}
      <FlowSection
        aria-label="How We Work"
        style={sheet('blue')}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em]">03 — How We Work</p>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div>
          <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-bold leading-[0.85] uppercase tracking-tight">
            Your
            <br />
            Way.
            <br />
            Done
            <br />
            Right.
          </h2>
        </div>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed text-[color:var(--soft)]">
          We don't push templates. We start with your challenges, build a tailored roadmap, and deliver
          against it — with radical transparency at every step.
        </p>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">01 — Discover</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Deep-dive workshops with your team to map challenges, goals, and current-state technology.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">02 — Design</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Architecture blueprints, solution designs, and a phased delivery plan built for your budget.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">03 — Deliver</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Agile sprints, dedicated PMs, and weekly progress reports — on time, every time.
            </p>
          </div>
        </div>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">04 — Deploy</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Zero-downtime rollouts with full testing, security sign-off, and team training included.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">05 — Optimise</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Post-launch monitoring, performance tuning, and continuous improvement sprints.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">06 — Scale</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Your business grows. We grow with it. Flexible retainers and on-demand expert support.
            </p>
          </div>
        </div>
      </FlowSection>

      {/* 04 — Our Impact */}
      <FlowSection
        aria-label="Our Impact"
        style={sheet('violet')}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em]">04 — Our Impact</p>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div>
          <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-bold leading-[0.85] uppercase tracking-tight">
            Real
            <br />
            Results
          </h2>
        </div>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed text-[color:var(--soft)]">
          Since 2019, one consistent outcome — businesses that outperform their competition because
          their technology finally works for them.
        </p>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">99.98% Uptime</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Average infrastructure availability delivered to managed services clients over the past 3 years.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">70% Faster</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Average reduction in operational onboarding time after digital transformation engagement.
            </p>
          </div>
        </div>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <p className="max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed text-[color:var(--soft)]">
          The UAE's most ambitious organisations chose WeThink because mediocre IT is not an option when
          you're building for Vision 2031.
        </p>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div className="flex flex-wrap gap-[3vw]">
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">100% On-Time</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Project delivery rate across our managed engagements. Deadlines are a commitment, not a target.
            </p>
          </div>
          <div className="min-w-[180px] flex-1">
            <p className="mb-2 text-sm font-bold uppercase tracking-wider">45% Cost Reduction</p>
            <p className="text-[clamp(0.85rem,1.3vw,1.05rem)] leading-relaxed text-[color:var(--soft)]">
              Average IT operational cost saving achieved through cloud optimisation and managed services.
            </p>
          </div>
        </div>
      </FlowSection>

      {/* 05 — Let's Build */}
      <FlowSection
        aria-label="Let's Build Together"
        style={sheet('white')}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em]">05 — Let's Build</p>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div>
          <h2 className="text-[clamp(3.5rem,12vw,14rem)] font-bold leading-[0.85] uppercase tracking-tight">
            Your
            <br />
            Move.
          </h2>
        </div>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <p className="mt-auto max-w-[50ch] text-[clamp(1rem,2.5vw,2rem)] font-normal leading-relaxed text-[color:var(--soft)]">
          The gap between where your business is and where it could be is a technology decision away.
          Let's close it — starting with a free strategy session, no commitment required.
        </p>
        <hr className="my-[2vw] border-t border-[color:var(--line)]" />
        <div>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              (document.querySelector('#contact') ? document.querySelector('#contact')!.scrollIntoView({ behavior: 'smooth' }) : window.location.assign('/#contact'));
            }}
            className="inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all hover:opacity-90"
            style={{ backgroundColor: '#7C3AED', color: '#fff' }}
          >
            Book a Free Strategy Session
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M3.75 9h10.5M10.5 5.25L14.25 9l-3.75 3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </FlowSection>

    </FlowArt>
  );
}
