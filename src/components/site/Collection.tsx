import { ProductCard } from "./ProductCard";
import type { Product } from "@/data/catalogue";

export function CollectionPage({ eyebrow, title, intro, image, items }: { eyebrow: string; title: string; intro: string; image: string; items: Product[] }) {
  return (
    <>
      <section className="grid md:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-16 md:px-16 lg:px-24">
          <span className="eyebrow text-gold">{eyebrow}</span>
          <h1 className="mt-4 text-5xl md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-md text-muted-foreground">{intro}</p>
        </div>
        <img src={image} alt="" fetchPriority="high" className="h-[50vh] w-full object-cover md:h-[70vh]" width={1152} height={1440} />
      </section>
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <p className="eyebrow mb-10 text-muted-foreground">{items.length} pieces · sample catalogue</p>
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  );
}
