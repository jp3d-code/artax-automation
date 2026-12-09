type LogoProps = { className?: string };

export function Logo({ className = "" }: LogoProps) {
  return (
    <span className={`brand ${className}`} aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none" className="brand-mark">
        <path d="M23.8 4 46 43h-9.6L23.8 20.3 11 43H1.5L23.8 4Z" fill="currentColor" />
        <path d="M21.4 34H31l5.1 9H16.4l5-9Z" fill="currentColor" />
      </svg>
      <span className="brand-name"><strong>ARTAX</strong><span>AUTOMATION</span></span>
    </span>
  );
}
