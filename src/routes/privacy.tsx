import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — ANUE" }, { name: "description", content: "Privacy Policy for the ANUE demonstration storefront." }, { property: "og:title", content: "Privacy Policy — ANUE" }, { property: "og:description", content: "Privacy Policy for the ANUE demonstration storefront." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <section className="mx-auto max-w-2xl px-6 py-24">
      <span className="eyebrow text-gold">Placeholder</span>
      <h1 className="mt-4 text-5xl">Privacy Policy</h1>
      <div className="mt-8 space-y-4 text-muted-foreground"><p>This is placeholder text for a portfolio demonstration. When you place an order request through the assistant, the details you share (name, email, phone, address) are passed to the store workflow to record and follow up on your request.</p><p>A full privacy policy should be written before any real launch.</p></div>
    </section>
  ),
});
