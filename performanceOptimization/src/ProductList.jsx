import { useEffect } from "react";

export default function ProductList({ products, onProductSelect }) {
  useEffect(() => {
    console.log("ProductList rendered");
  });

  return (
    <ul>
      {products.slice(0, 10).map((product) => (
        <li key={product.id} onClick={() => onProductSelect(product)}>
          {product.name} - ₹{product.price}
        </li>
      ))}
    </ul>
  );
}
