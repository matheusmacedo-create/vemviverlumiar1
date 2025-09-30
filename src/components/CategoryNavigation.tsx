import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface CategoryNavigationProps {
  className?: string;
}

const categories = [
  { name: 'Natureza & Aventura', icon: '🌿', href: '/categorias/natureza-e-aventura' }, // Link atualizado
  { name: 'Sabores Locais', icon: '🍯', href: '/categorias/sabores-locais' },
  { name: 'Hospedagem Única', icon: '🏡', href: '/categorias/hospedagem-unica' },
  { name: 'Cultura & Arte', icon: '🎨', href: '/categorias/cultura-e-arte' },
  { name: 'Bem-estar & Relaxamento', icon: '🧘‍♀️', href: '/categorias/bem-estar-e-relaxamento' },
  { name: 'Compras Locais', icon: '🛍️', href: '/categorias/compras-locais' },
];

const CategoryNavigation: React.FC<CategoryNavigationProps> = ({ className }) => {
  return (
    <nav className={cn("bg-white shadow-sm py-3", className)}>
      <div className="container mx-auto px-4">
        <div className="flex flex-nowrap items-center gap-4 overflow-x-auto pb-1 text-base md:flex-wrap md:justify-center md:gap-x-8 md:gap-y-2 md:text-lg">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={category.href}
            className="flex flex-shrink-0 items-center gap-2 rounded-full bg-muted/40 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-muted hover:text-primary md:flex-shrink md:bg-transparent md:px-0 md:py-0 md:text-base md:hover:bg-transparent"
          >
            <span className="text-xl">{category.icon}</span>
            {category.name}
          </Link>
        ))}
        </div>
      </div>
    </nav>
  );
};

export default CategoryNavigation;