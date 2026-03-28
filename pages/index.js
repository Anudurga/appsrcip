import Header from "../components/Header";
import ProductCard from "../components/ProductCard";

export default function Home({ products }) {
  return (
    <>
      <Header />

      <h1 className="main-title">Products</h1>

      <div className="grid">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </>
  );
}

// ✅ SSR (important for your assignment)
export async function getServerSideProps() {
  const res = await fetch("https://fakestoreapi.com/products");
  const products = await res.json();

  return {
    props: { products },
  };
}