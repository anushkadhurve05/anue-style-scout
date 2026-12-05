import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { availabilityLabel, formatPrice, getProduct, products } from "@/data/catalogue";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.product.name} — ANUE` : "Product — ANUE";
    const d = loaderData?.product.description ?? "ANUE product";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <section className="mx-auto max-w-xl px-6 py-32 text-center">
      <h1 className="text-4xl">This piece isn't in the collection.</h1>
      <Link to="/" className="eyebrow link-underline mt-6 inline-block">Return home</Link>
    </section>
  ),
  errorComponent: () => <p className="px-6 py-32 text-center">This page didn't load.</p>,
});

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3);
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:px-10">
        <img src={p.image} alt={p.name} fetchPriority="high" width={1152} height={1440} className="aspect-[4/5] w-full bg-card object-cover" />
        <div className="flex flex-col justify-center md:pl-8">
          <Link to={p.category === "fashion" ? "/fashion" : "/beauty"} className="eyebrow text-muted-foreground hover:text-foreground">
            {p.category === "fashion" ? "Fashion" : "Beauty"} / {p.subcategory}
          </Link>
          <h1 className="mt-4 text-5xl">{p.name}</h1>
          <p className="mt-4 text-xl text-espresso">{formatPrice(p.price)}</p>
          <p className="mt-6 max-w-md text-muted-foreground">{p.description}</p>
          {p.colours && <Opt label="Colour" values={p.colours} />}
          {p.sizes && <Opt label={p.category === "beauty" ? "Size" : "Sizes"} values={p.sizes} />}
          <p className="eyebrow mt-8 text-foreground">{availabilityLabel[p.availability]} <span className="text-muted-foreground">· sample</span></p>
          <div className="mt-8 border border-border bg-card p-5 text-sm text-muted-foreground">
            To check live price and availability or request an order, open the <strong className="font-medium text-foreground">ANUE Concierge</strong> in the corner and mention product ID <span className="font-medium text-foreground">{p.id}</span>. Online payment isn't offered in this version.
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
          <h2 className="mb-10 text-3xl">You may also like</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">{related.map((r) => <ProductCard key={r.id} product={r} />)}</div>
        </section>
      )}
    </>
  );
}

function Opt({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="mt-6">
      <p className="eyebrow text-muted-foreground">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {values.map((v) => <span key={v} className="border border-border px-3 py-1.5 text-sm">{v}</span>)}
      </div>
    </div>
  );
}
