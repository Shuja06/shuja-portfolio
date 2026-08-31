export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-[14px] px-[clamp(18px,4.5vw,44px)] py-[26px] font-mono text-[11.5px] tracking-[0.08em] text-dim">
        <span>Shuja Ali — Mangalore, India</span>
        <span className="flex flex-wrap gap-[18px]">
          <a
            href="https://github.com/Shuja06"
            target="_blank"
            rel="noopener"
            className="text-dim transition-colors hover:text-plasma"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/shuja-ali-8271652a4/"
            target="_blank"
            rel="noopener"
            className="text-dim transition-colors hover:text-plasma"
          >
            LinkedIn
          </a>
          <a
            href="mailto:shujaalidhandu06@gmail.com"
            className="text-dim transition-colors hover:text-plasma"
          >
            Email
          </a>
          <span>© 2026</span>
        </span>
      </div>
    </footer>
  );
}
