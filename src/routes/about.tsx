import { createFileRoute } from "@tanstack/react-router";
import img from "@/assets/story-light.webp";
import { Logo } from "@/components/site/Logo";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About ANUE" }, { name: "description", content: "ANUE is a fictional modern luxury house built on light, grace, simplicity and considered design." }, { property: "og:title", content: "About ANUE" }, { property: "og:description", content: "ANUE is a fictional modern luxury house built on light, grace, simplicity and considered design." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: About,
});

function About() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center">
      <Logo className="scale-125" />
      <h1 className="mt-14 text-5xl md:text-6xl">A house of quiet elegance.</h1>
      <p className="mt-8 text-lg text-muted-foreground">
        ANUE brings together fashion, beauty and everyday essentials under one considered point of view: that refinement lives in restraint. We favour soft light, natural textures and pieces that feel effortless to wear and to live with.
      </p>
      <img src={img} alt="" loading="lazy" width={1024} height={1024} className="mx-auto mt-16 aspect-[4/3] w-full object-cover" />
      <div className="mt-16 grid gap-10 text-left sm:grid-cols-2">
        {[["Light", "Airy palettes and fabrics that catch the day."], ["Grace", "Silhouettes that move with you, never against you."], ["Simplicity", "Fewer, finer things, chosen with care."], ["Considered design", "Every detail earns its place."]].map(([t, d]) => (
          <div key={t} className="border-t border-border pt-5">
            <h2 className="text-2xl">{t}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
      <p className="mt-16 text-xs text-muted-foreground">ANUE is a fictional brand created for a portfolio demonstration.</p>
    </section>
  );
}
