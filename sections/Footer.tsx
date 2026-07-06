export default function Footer() {
  return (
    <footer className="section-dark border-t border-border-dark px-4 py-8 sm:px-6">
      <p className="mx-auto max-w-6xl text-xs uppercase tracking-widest text-paper/40">
        © {new Date().getFullYear()} Chukwuka Nwokocha
      </p>
    </footer>
  );
}