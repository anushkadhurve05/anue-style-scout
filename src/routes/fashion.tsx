import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/collection-fashion.webp";
import { byCategory } from "@/data/catalogue";
import { CollectionPage } from "@/components/site/Collection";

export const Route = createFileRoute("/fashion")({
  head: () => ({ meta: [{ title: "Fashion — ANUE" }, { name: "description", content: "Tailored tops, dresses, trousers, bags and accessories from ANUE." }, { property: "og:title", content: "Fashion — ANUE" }, { property: "og:description", content: "Tailored tops, dresses, trousers, bags and accessories from ANUE." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <CollectionPage eyebrow="Collection 01" title="Fashion" intro="Tailored tops, fluid dresses, refined trousers, structured bags and quiet accessories." image={img} items={byCategory("fashion")} />
  ),
});
