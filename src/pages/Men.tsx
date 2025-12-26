import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import ProductCard from '@/components/ProductCard';

import { menProducts } from '@/data/products';

const Men = () => {
  return (
    <div className="min-h-screen bg-white text-[#111]">
      {/* Header */}
      <Header />
      <CartDrawer />

      {/* ========================= MAIN CONTENT ========================= */}
      <main className="container mx-auto px-6">

        {/* Page Title */}
        <section className="text-center mb-[50px]">
          <h1 className="text-3xl font-semibold">Men’s Collection</h1>
          <p className="text-[#666] mt-2">
            Refined formalwear, everyday essentials, and extended sizes
          </p>
        </section>

        {/* Subcategory Navigation */}
        <section className="subcategory-grid flex justify-center gap-[137px] pb-4">
          <a href="/men-casual" className="category-card">
            Casual
          </a>
          <a href="/men-formal" className="category-card">
            Formal
          </a>
          <a href="/men-plus-size" className="category-card">
            Plus Size
          </a>
        </section>

        {/* ========================= PRODUCT GRID ========================= */}
        <section className="product-grid grid gap-10 mt-10">
          {menProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Men;