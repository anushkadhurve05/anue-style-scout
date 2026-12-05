import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/collection-beauty.webp";
import { byCategory } from "@/data/catalogue";
import { CollectionPage } from "@/components/site/Collection";

export const Route = createFileRoute("/beauty")({
  head: () => ({ meta: [{ title: "Beauty & Personal Care — ANUE" }, { name: "description", content: "Cleansers, serums, moisturisers and haircare essentials from ANUE." }, { property: "og:title", content: "Beauty & Personal Care — ANUE" }, { property: "og:description", content: "Cleansers, serums, moisturisers and haircare essentials from ANUE." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => (
    <CollectionPage eyebrow="Collection 02" title="Beauty & Personal Care" intro="Gentle cleansers, lightweight serums, everyday moisturisers and haircare for simple rituals." image={img} items={byCategory("beauty")} />
  ),
});
