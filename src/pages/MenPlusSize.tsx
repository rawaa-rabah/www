import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import ProductCard from '@/components/ProductCard';
import { menPlusSizeProducts } from '@/data/products';
import heroManPlus from '@/assets/hero-man-plus.jpg';
import RaghadButton from '@/components/RaghadButton';

const MenPlusSize = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <CartDrawer />

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 lg:px-8 py-4">
        <nav className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <span className="mx-2">›</span>
          <Link to="/" className="hover:text-foreground transition-colors">Men</Link>
          <span className="mx-2">›</span>
          <span className="text-foreground">Plus Size</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="relative">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-start py-4 lg:py-8">
            {/* Left Content */}
            <div>
              <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4">
                Men Plus Size Jeans
              </h1>
              <p className="text-muted-foreground text-lg mb-8 max-w-md">
                Extended sizes designed for comfort, support, and confident fit.
              </p>

              {/* Info Cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-card rounded-xl shadow-card p-5">
                  <h3 className="font-serif font-bold text-lg text-foreground mb-3">Fit features</h3>
                  <ul className="text-muted-foreground text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-foreground">•</span>
                      Supportive waistband (less rolling)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-foreground">•</span>
                      Stretch panels for movement
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-foreground">•</span>
                      Multiple rises: mid, high
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-foreground">•</span>
                      Sizes: XL—5XL
                    </li>
                  </ul>
                </div>

                <div className="bg-card rounded-xl shadow-card p-5">
                  <h3 className="font-serif font-bold text-lg text-foreground mb-3">How to choose</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    If you prefer comfort, choose relaxed/straight. If you want a sharper look, choose tapered/slim with dark wash.
                  </p>
                  <RaghadButton
                    variant="outline"
                    className="rounded-full border-foreground/30 hover:bg-foreground hover:text-background transition-colors"
                  >
                    Read FAQ
                  </RaghadButton>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div>
              <img
                src={heroManPlus}
                alt="Man wearing plus size denim jeans"
                className="w-full h-auto rounded-2xl shadow-soft object-cover max-h-[400px] lg:max-h-[500px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-foreground text-center mb-10">
            Men Plus Size Jeans
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {menPlusSizeProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MenPlusSize;
