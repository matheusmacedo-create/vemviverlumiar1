import React from 'react';
import { MadeWithDyad } from '@/components/made-with-dyad';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Facebook, Instagram, Menu, X, Youtube } from 'lucide-react';
import CategoryNavigation from './CategoryNavigation';
import AdSenseAd from './AdSenseAd';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Locais', href: '#' },
  { label: 'Agenda', href: '#' },
  { label: 'Roteiros', href: '#' },
  { label: 'App', href: '#' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg">
      <div className="container mx-auto flex flex-col gap-4 px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-2xl font-bold hover:opacity-80 transition-opacity"
          >
            <img src="/logo.png" alt="Vem Viver Lumiar Logo" className="h-10 w-auto" />
          </Link>
          <div className="flex items-center gap-3 md:hidden">
            <Button
              variant="default"
              className="h-10 rounded-full bg-white px-4 py-2 text-sm font-semibold text-emerald-600 shadow-md hover:bg-gray-100"
            >
              Baixar App
            </Button>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <div
          className={cn(
            'flex-col items-center gap-4 md:flex md:flex-row md:justify-between md:gap-6',
            isMenuOpen ? 'flex' : 'hidden md:flex',
          )}
        >
          <nav className="w-full md:w-auto">
            <ul className="flex flex-col items-center gap-3 text-base font-medium md:flex-row md:gap-6 md:text-lg">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-gray-200 hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Button
            variant="default"
            className="hidden h-10 rounded-full bg-white px-6 py-2 text-emerald-600 shadow-md hover:bg-gray-100 md:inline-flex"
          >
            Baixar App
          </Button>
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-10 text-center shadow-inner mt-12">
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-left">
      {/* Coluna 1: Logo e Descrição */}
      <div className="flex flex-col items-center md:items-start">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-white mb-4">
          <img src="/logo.png" alt="Vem Viver Lumiar Logo" className="h-10 w-auto" />
        </Link>
        <p className="text-sm leading-relaxed mb-4 text-emerald-100">
          Descubra a essência de Lumiar. Conectando você aos melhores locais e experiências autênticas na Serra Fluminense.
        </p>
        <div className="flex space-x-4">
          <a href="#" className="text-emerald-100 hover:text-white transition-colors"><Facebook size={24} /></a>
          <a href="#" className="text-emerald-100 hover:text-white transition-colors"><Instagram size={24} /></a>
          <a href="#" className="text-emerald-100 hover:text-white transition-colors"><Youtube size={24} /></a>
        </div>
      </div>

      {/* Coluna 2: Institucional */}
      <div>
        <h3 className="font-bold text-lg text-white mb-4">Institucional</h3>
        <ul className="space-y-2">
          <li><Link to="/sobre-nos" className="hover:underline text-emerald-100 text-sm">Sobre Nós</Link></li>
          <li><Link to="/contato" className="hover:underline text-emerald-100 text-sm">Contato</Link></li>
          <li><Link to="/faq" className="hover:underline text-emerald-100 text-sm">FAQ</Link></li>
        </ul>
      </div>

      {/* Coluna 3: Legal */}
      <div>
        <h3 className="font-bold text-lg text-white mb-4">Legal</h3>
        <ul className="space-y-2">
          <li><Link to="/termos-de-uso" className="hover:underline text-emerald-100 text-sm">Termos de Uso</Link></li>
          <li><Link to="/politica-de-privacidade" className="hover:underline text-emerald-100 text-sm">Política de Privacidade</Link></li>
          <li><Link to="/politica-de-cookies" className="hover:underline text-emerald-100 text-sm">Política de Cookies</Link></li>
          <li><Link to="/aviso-legal" className="hover:underline text-emerald-100 text-sm">Aviso Legal</Link></li>
        </ul>
      </div>

      {/* Coluna 4: Comunidade */}
      <div>
        <h3 className="font-bold text-lg text-white mb-4">Comunidade</h3>
        <ul className="space-y-2">
          <li><Link to="/diretrizes-da-comunidade" className="hover:underline text-emerald-100 text-sm">Diretrizes da Comunidade</Link></li>
          <li><a href="#" className="hover:underline text-emerald-100 text-sm">Central de Ajuda</a></li>
          <li><Link to="/politica-de-cancelamento-e-reembolso" className="hover:underline text-emerald-100 text-sm">Cancelamento e Reembolso</Link></li>
        </ul>
      </div>
    </div>
    <div className="mt-10 pt-6 border-t border-emerald-700 text-emerald-100 text-sm">
      <p>&copy; {new Date().getFullYear()} Vem Viver Lumiar. Todos os direitos reservados.</p>
      <MadeWithDyad />
    </div>
  </footer>
);

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <CategoryNavigation />
      <AdSenseAd slot="YOUR_GLOBAL_LEADERBOARD_AD_SLOT_ID" format="auto" style={{ height: '100px', maxWidth: '970px', margin: '1rem auto' }} />
      <main className="flex-grow container mx-auto"> {/* Removido p-4 md:p-6 */}
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;