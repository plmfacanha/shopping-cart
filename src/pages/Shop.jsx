import { useOutletContext } from "react-router";
import { ProductCard, ProductCardSkeleton } from "@/components/ProductCard";

export default function Shop() {
  const { products, error, handleAdd } = useOutletContext();

  return (
    <main className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {error ? (
        <p>Page couldn't load: {error.message}</p>
      ) : (
        products.map((p) => (
          <ProductCard
            key={p.id}
            title={p.title}
            price={p.price}
            category={p.category}
            description={p.description}
            image={p.image}
            onAdd={() => handleAdd(p)}
          />
        ))
      )}
      <ProductCardSkeleton />
    </main>
  );
}
