import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero-campaign.webp";
import fashionImg from "@/assets/collection-fashion.webp";
import beautyImg from "@/assets/collection-beauty.webp";
import storyImg from "@/assets/story-light.webp";
import { products } from "@/data/catalogue";
import { ProductCard } from "@/components/site/ProductCard";
import { Star } from "@/components/site/Logo";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "ANUE — Elegance, in Every Detail" }, { name: "description", content: "Discover a considered collection of fashion, beauty and everyday essentials from ANUE." }, { property: "og:title", content: "ANUE — Elegance, in Every Detail" }, { property: "og:description", content: "Discover a considered collection of fashion, beauty and everyday essentials from ANUE." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Index,
});

const curated = ["ANF-001", "ANF-004", "ANB-002", "ANF-002", "ANB-003", "ANF-005"]
  .map((id) => products.find((p) => p.id === id))
  .filter((p) => p !== undefined);

function Index() {
  return (
    <>
      <section className="relative h-[calc(100svh-7rem)] min-h-[34rem] max-h-[54rem] overflow-hidden">
        <img src={hero} alt="Woman in an ivory silk dress in soft morning light" fetchPriority="high" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover object-[70%_center]" />
        <div className="absolute inset-0 bg-linear-to-r from-background/85 via-background/40 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 lg:px-10">
          <span className="eyebrow text-espresso">The Collection</span>
          <h1 className="mt-6 max-w-xl text-6xl leading-[0.95] md:text-8xl">
            Elegance, <em className="text-espresso">in Every Detail.</em>
          </h1>
          <p className="mt-8 max-w-sm text-base text-foreground/80">
            Discover a considered collection of fashion, beauty and everyday essentials.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <Link to="/fashion" className="eyebrow bg-espresso px-8 py-4 text-ivory transition-colors hover:bg-foreground">
              Explore the collection
            </Link>
            <Link to="/beauty" className="eyebrow link-underline pb-1 text-foreground">Discover beauty</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-8 md:grid-cols-2">
          {[
            { to: "/fashion" as const, img: fashionImg, n: "01", t: "Fashion", d: "Clothing, bags and accessories" },
            { to: "/beauty" as const, img: beautyImg, n: "02", t: "Beauty & Personal Care", d: "Skincare, haircare and selected essentials" },
          ].map((c, i) => (
            <Link key={c.to} to={c.to} className={`group block ${i === 1 ? "md:mt-24" : ""}`}>
              <div className="aspect-[4/5] overflow-hidden">
                <img src={c.img} alt="" loading="lazy" width={1152} height={1440} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]" />
              </div>
              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-serif text-lg text-gold">{c.n}</span>
                <div>
                  <h2 className="text-4xl">{c.t}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
                  <span className="eyebrow link-underline mt-4 inline-block pb-0.5">Shop now</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-card py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-14 flex flex-col items-center text-center">
            <Star className="h-3 w-3 text-gold" />
            <h2 className="mt-4 text-5xl">Curated for You</h2>
            <p className="mt-3 text-sm text-muted-foreground">A considered edit across the house — sample catalogue.</p>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {curated.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 lg:px-10">
        <img src={storyImg} alt="Sheer linen curtain catching morning light" loading="lazy" width={1024} height={1024} className="aspect-square w-full object-cover" />
        <div className="md:pl-12">
          <span className="eyebrow text-gold">Our Philosophy</span>
          <h2 className="mt-4 text-5xl leading-tight">Light, grace and the beauty of less.</h2>
          <p className="mt-6 text-muted-foreground">
            ANUE is built on simplicity and considered design. We choose fewer, finer things — pieces with quiet presence that move easily from morning to evening, and rituals that feel calm rather than complicated.
          </p>
          <Link to="/about" className="eyebrow link-underline mt-8 inline-block pb-0.5">About ANUE</Link>
        </div>
      </section>
    </>
  );
}
