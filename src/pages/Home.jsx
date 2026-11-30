import { Link } from "react-router";
import { Store } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 py-24 text-center">
      <Store className="size-12" />
      <h2 className="text-4xl font-bold">Welcome to FucaSurf Shop</h2>
      <p className="max-w-md text-muted-foreground">
        Browse our latest products, add what you like to your cart, and review
        everything before checkout.
      </p>
      <Link
        to="/shop"
        className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/80"
      >
        Go to the shop
      </Link>
    </main>
  );
}
