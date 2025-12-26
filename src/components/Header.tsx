import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import RaghadButton from '@/components/RaghadButton';

const Header = () => {
  const { totalItems, setIsCartOpen } = useCart();
  const location = useLocation();

  const navLinks = [
    { href: '/', label: 'HOME' },
    { href: '/women', label: 'WOMEN' },
    { href: '/men', label: 'MEN' },
    { href: '/men-plus-size', label: 'PLUS SIZE' },
    { href: '#contact', label: 'CONTACT' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex flex-col">
              <span className="text-xl lg:text-2xl font-serif font-bold text-foreground tracking-wide">
                <span className="text-2xl lg:text-3xl">R</span>AGHAD
              </span>
              <span className="text-[10px] lg:text-xs text-muted-foreground tracking-widest -mt-1">
                Jeans Only
              </span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-foreground ${
                  location.pathname === link.href
                    ? 'text-foreground'
                    : 'text-muted-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Cart Button */}
          <RaghadButton
            variant="outline"
            className="flex items-center gap-2 rounded-full px-4 py-2 border-foreground/20 hover:bg-secondary"
            onClick={() => setIsCartOpen(true)}
          >
            <span className="text-sm font-medium">CART</span>
            <div className="relative">
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-foreground text-background text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </div>
          </RaghadButton>
        </div>
      </div>
    </header>
  );
};

export default Header;
