import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import type { Produto } from '@/lib/supabase';

interface ProductCardProps {
  produto: Produto;
}

const ProductCard = ({ produto }: ProductCardProps) => {
  const whatsappMessage = encodeURIComponent(
    `Olá! Quero comprar:\n\n📦 *${produto.nome}*\n💰 Preço: *${produto.preco.toLocaleString('pt-MZ')} MT*\n\nEstá disponível?`
  );
  const whatsappUrl = `https://wa.me/258845558517?text=${whatsappMessage}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow duration-300"
    >
      <Link to={`/produto/${produto.id}`} className="block relative overflow-hidden aspect-square">
        {produto.destaque && (
          <span className="absolute top-3 left-3 z-10 gradient-hero text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
            DESTAQUE
          </span>
        )}
        <img
          src={produto.imagem_principal}
          alt={produto.nome}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </Link>

      <div className="p-4">
        <Link to={`/produto/${produto.id}`}>
          <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors">
            {produto.nome}
          </h3>
        </Link>
        <p className="text-lg font-bold text-primary mb-3">
          {produto.preco.toLocaleString('pt-MZ')} MT
        </p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full gradient-primary text-primary-foreground py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <MessageCircle size={16} />
          Comprar no WhatsApp
        </a>
      </div>
    </motion.div>
  );
};

export default ProductCard;
