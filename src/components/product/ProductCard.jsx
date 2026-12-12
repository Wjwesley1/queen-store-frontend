import React from "react";
import { Link } from "react-router-dom";
import { useFavoritos } from "../../context/FavoritosContext";
import { useCarrinho } from "../../context/CarrinhoContext";

export default function ProductCard({ produto }) {
  const { toggleFavorito, isFavorito } = useFavoritos();
  const { addToCart } = useCarrinho();

  const foto =
    produto.imagens?.[0] ||
    produto.imagem ||
    "https://i.ibb.co/0s0qQ6Q/placeholder-queen.jpg";
  const esgotado = produto.estoque === 0;

  return (
    <div className="group border border-dashed border-cork-border rounded-card bg-surface/30 overflow-hidden flex flex-col justify-between transition-colors hover:border-cream/40">
      {/* ÁREA DA IMAGEM / VOID CONTAINER */}
      <Link
        to={`/produto/${produto.id}`}
        className="block relative overflow-hidden bg-canvas aspect-square border-b border-dashed border-cork-border"
      >
        <img
          src={foto}
          alt={produto.nome}
          loading="lazy"
          className="w-full h-full object-cover filter contrast-105 brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* METADADOS / BADGES EM CAIXA ALTA */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {produto.badge && (
            <span className="bg-canvas/90 border border-cork-border text-cream px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider">
              {produto.badge}
            </span>
          )}
          {produto.estoque <= 5 && produto.estoque > 0 && (
            <span className="bg-canvas/90 border border-ember/70 text-ember px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider">
              Últimas Unidades
            </span>
          )}
        </div>

        {/* STATUS ESGOTADO */}
        {esgotado && (
          <div className="absolute inset-0 bg-canvas/80 backdrop-blur-[2px] flex items-center justify-center z-10">
            <span className="text-cream font-medium text-[11px] uppercase tracking-[0.2em] border border-cork-border px-3 py-1 bg-canvas">
              Esgotado
            </span>
          </div>
        )}

        {/* BOTÃO FAVORITO (Contorno discreto) */}
        <button
          type="button"
          aria-label="Favoritar produto"
          onClick={(e) => {
            e.preventDefault();
            toggleFavorito(produto);
          }}
          className="absolute top-3 right-3 bg-canvas/80 p-2 rounded-full border border-cork-border text-cream/70 hover:text-cream transition-colors z-10"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill={isFavorito(produto.id) ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </Link>

      {/* DETALHES E AÇÃO */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between gap-4">
        <div>
          <h3 className="font-medium text-[12px] sm:text-[13px] uppercase tracking-wide text-cream line-clamp-2 leading-tight mb-2">
            {produto.nome}
          </h3>
          <p className="text-cream/90 font-medium text-[15px] sm:text-[16px]">
            R$ {parseFloat(produto.preco).toFixed(2)}
          </p>
        </div>

        {/* BOTÃO DE ADICIONAR (Formato Ghost com contorno Cream) */}
        <button
          type="button"
          onClick={() => !esgotado && addToCart(produto, 1)}
          disabled={esgotado}
          className={`w-full py-2.5 rounded-ghost border text-[11px] font-medium uppercase tracking-wider transition-colors ${
            esgotado
              ? "border-cork-border text-cream/20 cursor-not-allowed bg-transparent"
              : "border-cream/40 text-cream hover:bg-cream hover:text-canvas hover:border-cream"
          }`}
        >
          {esgotado ? "Indisponível" : "Adicionar à Sacola"}
        </button>
      </div>
    </div>
  );
}