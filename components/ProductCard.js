import Image from "next/image";

export default function ProductCard({ product }) {
  if (!product) return null;

  return (
    <div className="card">
      <Image
        src={product.image}
        alt={product.title}
        width={200}
        height={200}
        className="product-img"
      />

      <h2 className="title">{product.title}</h2>
      <p className="price">${product.price}</p>
    </div>
  );
}