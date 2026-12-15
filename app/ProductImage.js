import { withBase } from "../lib/store";

export default function ProductImage({ product, size = "md" }) {
  return (
    <div className={`pimg pimg-${size}`}>
      {product.image ? <img src={product.image.startsWith("/") ? withBase(product.image) : product.image} alt={product.name} /> : <span>{product.emoji || "📦"}</span>}
    </div>
  );
}
