import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-4">Vanda Hair Fashion</h3>
            <p className="text-background/70 text-sm leading-relaxed">
              Próteses capilares premium, roupas e sapatilhas em Maputo, Moçambique. 
              Transforme seu visual com qualidade e estilo.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-background/70 hover:text-primary transition-colors">Início</Link>
              <Link to="/categoria/proteses-capilares" className="text-sm text-background/70 hover:text-primary transition-colors">Próteses</Link>
              <Link to="/categoria/roupas-femininas" className="text-sm text-background/70 hover:text-primary transition-colors">Roupas</Link>
              <Link to="/categoria/sapatilhas" className="text-sm text-background/70 hover:text-primary transition-colors">Sapatilhas</Link>
              <Link to="/contato" className="text-sm text-background/70 hover:text-primary transition-colors">Contato</Link>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <div className="flex flex-col gap-3">
              <a href="https://wa.me/258845558517" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-background/70 hover:text-primary transition-colors">
                <Phone size={16} /> +258 84 555 8517
              </a>
              <a href="https://instagram.com/vanda._hairfashion" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-background/70 hover:text-primary transition-colors">
                <Instagram size={16} /> @vanda._hairfashion
              </a>
              <a href="https://www.google.com/maps?q=-25.920775,32.509625" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-background/70 hover:text-primary transition-colors">
                <MapPin size={16} /> Av. das Indústrias, Matola
              </a>
            </div>
            <div className="flex gap-3 mt-4">
              <a href="https://wa.me/258845558517" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors">
                <MessageCircle size={18} />
              </a>
              <a href="https://instagram.com/vanda._hairfashion" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-background/10 hover:bg-primary transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-8 pt-6 text-center">
          <p className="text-sm text-background/50">
            © 2025 Vanda Hair Fashion. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
