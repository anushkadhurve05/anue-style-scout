import { Link } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { products, formatPrice } from "@/data/catalogue";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const nav = [
  { to: "/", label: "Home" },
  { to: "/fashion", label: "Fashion" },
  { to: "/beauty", label: "Beauty" },
  { to: "/about", label: "About ANUE" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const results = q.trim()
    ? products.filter((p) => `${p.name} ${p.subcategory} ${p.category}`.toLowerCase().includes(q.toLowerCase()))
    : [];

  return (
    <>
      <div className="bg-espresso px-4 py-2 text-center">
        <p className="eyebrow text-[0.6rem] text-ivory">Considered pieces for light, graceful living</p>
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 py-4 lg:px-10">
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: true }}
                className="eyebrow link-underline pb-0.5 text-foreground"
                activeProps={{ className: "text-espresso [background-size:100%_1px]" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <button
            className="justify-self-start p-2 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link to="/" aria-label="ANUE home">
            <Logo />
          </Link>
          <button
            className="justify-self-end p-2 transition-colors hover:text-gold"
            aria-label="Search products"
            onClick={() => setSearchOpen(true)}
          >
            <Search className="h-5 w-5" strokeWidth={1.4} />
          </button>
        </div>
        {open && (
          <nav aria-label="Mobile" className="flex flex-col border-t border-border px-6 py-4 md:hidden">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="eyebrow py-3 text-foreground">
                {n.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="max-w-lg rounded-none border-border bg-background p-8">
          <DialogTitle className="font-serif text-2xl font-normal">Search the collection</DialogTitle>
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Silk, serum, tote…"
            aria-label="Search products"
            className="mt-2 w-full border-b border-foreground/40 bg-transparent py-2 text-lg outline-hidden focus:border-foreground"
          />
          <ul className="mt-4 flex max-h-80 flex-col overflow-auto">
            {results.map((p) => (
              <li key={p.id}>
                <Link
                  to="/product/$id"
                  params={{ id: p.id }}
                  onClick={() => setSearchOpen(false)}
                  className="grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-3 hover:bg-muted"
                >
                  <img src={p.image} alt="" className="h-14 w-12 object-cover" />
                  <span className="min-w-0 truncate font-serif text-lg">{p.name}</span>
                  <span className="text-sm text-muted-foreground">{formatPrice(p.price)}</span>
                </Link>
              </li>
            ))}
            {q.trim() && results.length === 0 && (
              <li className="py-4 text-sm text-muted-foreground">No pieces match “{q}”.</li>
            )}
          </ul>
        </DialogContent>
      </Dialog>
    </>
  );
}
