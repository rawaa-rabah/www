import { Link } from 'react-router-dom';

interface HeroButtonProps {
  children: React.ReactNode;
  href: string;
  variant?: 'filled' | 'outline';
}

const HeroButton = ({ children, href, variant = 'outline' }: HeroButtonProps) => {
  const baseClasses = "inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium transition-all duration-200";
  
  const variantClasses = {
    filled: "bg-foreground text-background hover:bg-foreground/90",
    outline: "bg-transparent border border-foreground/30 text-foreground hover:bg-foreground hover:text-background"
  };

  return (
    <Link to={href} className={`${baseClasses} ${variantClasses[variant]}`}>
      {children}
    </Link>
  );
};

export default HeroButton;
