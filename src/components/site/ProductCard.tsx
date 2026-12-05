import { Link } from "@tanstack/react-router";
import { availabilityLabel, formatPrice, type Product } from "@/data/catalogue";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="relative block aspect-[4/5] overflow-hidden bg-card"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={1152}
          height={1440}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {product.availability !== "in_stock" && (
          <span className="eyebrow absolute left-3 top-3 bg-background/90 px-2 py-1 text-[0.6rem] text-espresso">
            {availabilityLabel[product.availability]}
          </span>
        )}
      </Link>
      <div className="mt-4 flex flex-col gap-1">
        <span className="eyebrow text-muted-foreground">{product.subcategory}</span>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3">
          <h3 className="min-w-0 truncate font-serif text-xl">{product.name}</h3>
          <span className="shrink-0 text-sm text-espresso">{formatPrice(product.price)}</span>
        </div>
        {product.colours && (
          <p className="text-xs text-muted-foreground">{product.colours.join(" · ")}</p>
        )}
        <Link
          to="/product/$id"
          params={{ id: product.id }}
          className="eyebrow link-underline mt-2 self-start pb-0.5 text-foreground"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
