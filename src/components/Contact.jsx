import { useMagnetic } from "../hooks/useMagnetic";

function MagneticLink({ href, className, children, ...rest }) {
  const { elRef } = useMagnetic();
  return (
    <a ref={elRef} href={href} className={className} {...rest}>
      {children}
    </a>
  );
}

const SOCIAL_BASE =
  "inline-flex h-12 max-w-full items-center gap-[clamp(8px,2.5vw,11px)] rounded-2xl border border-line bg-[rgba(13,18,32,0.4)] px-[clamp(12px,4vw,17px)] text-[clamp(13px,4vw,16px)] text-ink transition-[border-color,background,box-shadow] duration-300 hover:border-line-2 hover:bg-[rgba(18,24,40,0.7)] hover:shadow-[0_0_30px_-12px_rgba(111,227,242,0.3)]";

export default function Contact() {
  return (
    <section id="contact" className="relative">
      <div className="relative z-10 mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-[clamp(28px,5vw,64px)] px-[clamp(18px,4.5vw,44px)] py-[clamp(52px,7vw,110px)] xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="hidden min-w-0 place-items-center sm:grid" style={{ height: "clamp(280px,34vw,460px)" }}>
          <img
            src="/rocket.png"
            alt=""
            className="relative h-[clamp(260px,32vw,440px)] w-auto max-w-full object-contain"
            style={{
              filter: "drop-shadow(0 0 46px rgba(61,139,253,0.32))",
              animation: "floaty 9s ease-in-out infinite",
            }}
          />
        </div>

        <div className="min-w-0">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.2em] text-plasma">
            05 — Contact
          </span>
          <h2
            className="mt-5 max-w-[15ch] text-[clamp(34px,5.6vw,64px)] font-semibold leading-[1.0] tracking-[-0.05em]"
            style={{ textShadow: "0 0 60px rgba(120,190,255,0.28)" }}
          >
            Let's connect<span className="text-plasma">.</span>
          </h2>
          <p className="mt-[22px] max-w-[42ch] text-[17px] leading-[1.6] text-muted">
            Always up for a conversation — internships, projects, or ideas worth exploring. Email's the best way to reach me.
          </p>

          <div className="mt-[30px] flex flex-wrap gap-[11px]">
            <MagneticLink
              href="mailto:shujaalidhandu06@gmail.com"
              className="inline-flex h-12 max-w-full items-center gap-[clamp(8px,2.5vw,11px)] rounded-2xl border border-plasma/55 bg-plasma/7 px-[clamp(12px,4vw,18px)] text-[clamp(13px,4vw,16px)] text-ink transition-[border-color,background,box-shadow] duration-300 hover:border-plasma/90 hover:bg-plasma/12 hover:shadow-[0_0_34px_-8px_rgba(111,227,242,0.45)]"
            >
              <span aria-hidden="true" className="grid flex-shrink-0 place-items-center">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#6fe3f2" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
                  <path d="M3.4 6.6L12 13l8.6-6.4" />
                </svg>
              </span>
              shujaalidhandu06@gmail.com
            </MagneticLink>

            <MagneticLink href="https://www.linkedin.com/in/shuja-ali-8271652a4/" target="_blank" rel="noopener" className={SOCIAL_BASE}>
              <span aria-hidden="true" className="grid flex-shrink-0 place-items-center">
                <svg viewBox="0 0 24 24" width="19" height="19" fill="#3d8bfd">
                  <path d="M4.5 3A1.8 1.8 0 1 0 4.5 6.6 1.8 1.8 0 0 0 4.5 3zM3 8.4h3.1V21H3zM9 8.4h3v1.7c.5-.9 1.7-1.9 3.6-1.9 2.6 0 4.4 1.6 4.4 5.1V21h-3.1v-7c0-1.8-.7-2.8-2.2-2.8-1.3 0-2.1.9-2.4 1.7-.1.3-.2.7-.2 1.1V21H9z" />
                </svg>
              </span>
              LinkedIn
            </MagneticLink>

            <MagneticLink href="https://github.com/Shuja06" target="_blank" rel="noopener" className={SOCIAL_BASE}>
              <span aria-hidden="true" className="grid flex-shrink-0 place-items-center">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="#eef2fb">
                  <path d="M12 2.2A9.8 9.8 0 0 0 8.9 21.3c-.5.1-.7-.2-.7-.5v-1.9c-2.7.6-3.3-1.3-3.3-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.5 4.9.4.4.7 1 .7 2v3c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2z" />
                </svg>
              </span>
              GitHub
            </MagneticLink>

            <MagneticLink href="https://leetcode.com/u/Shujaali/" target="_blank" rel="noopener" className={SOCIAL_BASE}>
              <span aria-hidden="true" className="grid flex-shrink-0 place-items-center">
                <svg viewBox="0 0 24 24" width="19" height="19" fill="none" strokeWidth="2" strokeLinecap="round">
                  <path d="M14.5 3.5L7.8 10.2a2.6 2.6 0 0 0 0 3.6l6.7 6.7" stroke="#f5a623" />
                  <path d="M9.5 12h10" stroke="#ffd43b" />
                  <path d="M12.4 6.6L17 2" stroke="#b0b7c9" />
                </svg>
              </span>
              LeetCode
            </MagneticLink>

            <MagneticLink href="https://codeforces.com/profile/Shuja06" target="_blank" rel="noopener" className={SOCIAL_BASE}>
              <span aria-hidden="true" className="grid flex-shrink-0 place-items-end gap-[2.5px]">
                <svg viewBox="0 0 24 24" width="19" height="19">
                  <rect x="3" y="10" width="4.6" height="11" rx="1.4" fill="#f5c542" />
                  <rect x="9.7" y="4.5" width="4.6" height="16.5" rx="1.4" fill="#3d8bfd" />
                  <rect x="16.4" y="8" width="4.6" height="13" rx="1.4" fill="#e5483d" />
                </svg>
              </span>
              Codeforces
            </MagneticLink>
          </div>

          <div className="mt-[38px] flex items-center gap-[18px] border-l border-line pl-[clamp(18px,2.2vw,26px)]">
            <span
              aria-hidden="true"
              className="relative grid h-14 w-14 flex-shrink-0 place-items-center rounded-full border border-nova/24"
              style={{
                background:
                  "radial-gradient(circle at 34% 30%, rgba(169,139,255,0.30), rgba(20,24,48,0.9) 70%)",
              }}
            >
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
                <circle cx="12" cy="11" r="5.4" fill="#8f9ee0" />
                <ellipse
                  cx="12"
                  cy="12.4"
                  rx="10"
                  ry="3"
                  stroke="rgba(200,210,255,0.75)"
                  strokeWidth="1.2"
                  transform="rotate(-18 12 12.4)"
                />
              </svg>
            </span>
            <span className="min-w-0">
              <span className="block text-[16.5px] text-plasma">
                Always excited to collaborate
              </span>
              <span className="mt-1 block text-[16.5px] text-muted">
                on ideas that create impact.
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
