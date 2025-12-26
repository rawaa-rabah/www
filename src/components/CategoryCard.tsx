import { Link } from 'react-router-dom';
import RaghadButton from '@/components/RaghadButton';

interface CategoryCardProps {
  title: string;
  description: string;
  href: string;
}

const CategoryCard = ({ title, description, href }: CategoryCardProps) => {
  return (
    <div className="bg-card rounded-xl shadow-card p-6 text-center hover:shadow-hover transition-all duration-300">
      <h3 className="font-serif font-bold text-xl text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{description}</p>
      <Link to={href}>
        <RaghadButton
          variant="outline"
          className="rounded-full border-foreground/30 hover:bg-foreground hover:text-background transition-colors px-6"
        >
          Open
        </RaghadButton>
      </Link>
    </div>
  );
};

export default CategoryCard;
