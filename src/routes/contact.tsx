import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — ANUE" }, { name: "description", content: "Contact for the ANUE demonstration storefront." }, { property: "og:title", content: "Contact — ANUE" }, { property: "og:description", content: "Contact for the ANUE demonstration storefront." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <section className="mx-auto max-w-2xl px-6 py-24">
      <span className="eyebrow text-gold">Placeholder</span>
      <h1 className="mt-4 text-5xl">Contact</h1>
      <div className="mt-8 space-y-4 text-muted-foreground"><p>For enquiries about products or an order request, the quickest route is the ANUE Concierge — the assistant button in the bottom-right corner.</p><p>Email (placeholder): hello@anue.example</p><p>Telephone (placeholder): +44 (0)20 0000 0000</p></div>
    </section>
  ),
});
