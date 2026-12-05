import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  const col = "flex flex-col gap-3 text-sm text-muted-foreground";
  const a = "link-underline self-start hover:text-foreground transition-colors";
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4 lg:px-10">
        <div className="flex flex-col items-start gap-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">Considered fashion, beauty and everyday essentials.</p>
        </div>
        <nav aria-label="Shop" className={col}>
          <span className="eyebrow text-foreground">Shop</span>
          <Link to="/fashion" className={a}>Fashion</Link>
          <Link to="/beauty" className={a}>Beauty</Link>
        </nav>
        <nav aria-label="House" className={col}>
          <span className="eyebrow text-foreground">The House</span>
          <Link to="/about" className={a}>About</Link>
          <Link to="/contact" className={a}>Contact</Link>
          <Link to="/privacy" className={a}>Privacy Policy</Link>
          <Link to="/terms" className={a}>Terms</Link>
        </nav>
        <div className={col}>
          <span className="eyebrow text-foreground">Contact <span className="text-muted-foreground">(placeholder)</span></span>
          <span>hello@anue.example</span>
          <span>+44 (0)20 0000 0000</span>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-6 py-6 text-xs text-muted-foreground lg:px-10">
          © {new Date().getFullYear()} ANUE — a fictional brand. Portfolio demonstration; products and prices are sample data.
        </p>
      </div>
    </footer>
  );
}
