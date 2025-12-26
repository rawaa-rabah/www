import { useCart } from '@/context/CartContext';
import { Product } from '@/types/Product';
import RaghadButton from '@/components/RaghadButton';

interface ProductCardProps {
  product: Product;
  showAddButton?: boolean;
}

const ProductCard = ({ product, showAddButton = true }: ProductCardProps) => {
  const { addItem } = useCart();

  return (
    <div className="group bg-card rounded-xl shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-2 overflow-hidden">
      <div className="aspect-[3/4] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-serif font-semibold text-foreground text-lg">{product.name}</h3>
        <p className="text-sm text-muted-foreground mt-1">{product.tags}</p>
        <p className="font-bold text-foreground text-lg mt-2">${product.price.toFixed(2)}</p>
        {showAddButton && (
          <RaghadButton
            onClick={() => addItem(product)}
            className="w-full mt-3 rounded-full bg-secondary text-foreground border border-foreground/20 hover:bg-foreground hover:text-background transition-colors font-medium"
          >
            Add
          </RaghadButton>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
