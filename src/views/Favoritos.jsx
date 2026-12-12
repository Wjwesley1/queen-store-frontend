import React from "react";
import { Link } from "react-router-dom";
import { useFavoritos } from "../context/FavoritosContext";
import ProductCard from "../components/product/ProductCard";

export default function Favoritos() {
  const { favoritos } = useFavoritos();

  return (
    <div className="min-h-screen bg-canvas text-cream py-16 px-6 font-display">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-3 mb-12 pb-6 border-b border-dashed border-cork-border">
          <div>
            <span className="text-[10px] font-medium text-ember tracking-[0.2em] uppercase mb-2 block">
              Lista de Desejos
            </span>
            <h1 className="text-heading font-medium leading-[0.9] uppercase text-cream">
              Seus Favoritos
            </h1>
          </div>
          <span className="text-[11px] font-legal uppercase text-cream/40">
            {favoritos.length} {favoritos.length === 1 ? "Item" : "Itens"}
          </span>
        </div>

        {favoritos.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-cork-border rounded-card bg-surface/10 px-6">
            <p className="text-cream/50 text-[14px] uppercase tracking-wider mb-6">
              Nenhum espécime foi salvo em sua lista de desejos.
            </p>
            <Link
              to="/#produtos"
              className="inline-block px-8 py-3.5 rounded-pill bg-surface border border-cream text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
            >
              Explorar a Coleção
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {favoritos.map((produto) => (
              <ProductCard key={produto.id} produto={produto} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}