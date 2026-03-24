import { useMemo } from "react";

function ProductList({ products, search }) {
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [products, search]);

  return (
    <div>
      {filteredProducts.map((p) => (
        <Product key={p.id} product={p} />
      ))}
    </div>
  );
}
