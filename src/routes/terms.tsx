import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms — ANUE" }, { name: "description", content: "Terms for the ANUE demonstration storefront." }, { property: "og:title", content: "Terms — ANUE" }, { property: "og:description", content: "Terms for the ANUE demonstration storefront." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <section className="mx-auto max-w-2xl px-6 py-24">
      <span className="eyebrow text-gold">Placeholder</span>
      <h1 className="mt-4 text-5xl">Terms</h1>
      <div className="mt-8 space-y-4 text-muted-foreground"><p>This is placeholder text for a portfolio demonstration. ANUE is a fictional brand; products and prices shown are sample data, and no payment is taken on this website.</p><p>Order requests made through the assistant are requests only and are confirmed separately.</p></div>
    </section>
  ),
});
