const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4 sm:px-6 sm:py-5">
        <a href="#hero" className="font-serif text-base text-navy sm:text-lg">
          Chukwuka Nwokocha
        </a>
        {/* Always visible — wraps and shrinks on narrow screens instead of
            disappearing behind a hamburger menu that was never built. */}
        <nav aria-label="Primary" className="flex flex-wrap gap-3 sm:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[10px] font-medium uppercase tracking-widest text-navy/70 transition-colors hover:text-accent sm:text-xs"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}