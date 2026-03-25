import Banner from "../components/Banner";
import ProductList from "../components/ProductList";
import Footer from "../components/Footer";

export default function Home({ addToCart }) {
  return (
    <main>
      <Banner />
      <ProductList addToCart={addToCart} />
      <Footer />
    </main>
  );
}