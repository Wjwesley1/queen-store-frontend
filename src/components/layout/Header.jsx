import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCarrinho } from "../../context/CarrinhoContext";
import { useFavoritos } from "../../context/FavoritosContext";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const location = useLocation();
  const { cliente, logout } = useAuth();
  const { totalItens, totalValor } = useCarrinho();
  const { favoritos } = useFavoritos();

  const isAdminRoute = location.pathname.startsWith("/admin");
  if (isAdminRoute) return null;

  return (
    <header className="sticky top-0 z-50 bg-canvas/90 backdrop-blur-md border-b border-dashed border-cork-border transition-all">
      <div className="container mx-auto px-6 h-20 flex justify-between items-center">
        {/* LOGO WORDMARK */}
        <Link to="/" className="flex flex-col leading-none select-none group">
          <span className="text-[20px] font-medium tracking-[0.08em] text-cream uppercase">
            QUEEN STORE
          </span>
          <span className="text-[9px] font-medium text-ember tracking-[0.25em] uppercase mt-1">
            Atelier de Cosméticos
          </span>
        </Link>

        {/* NAVEGAÇÃO DESKTOP (Uppercase 500) */}
        <nav className="hidden md:flex items-center gap-10">
          <a
            href="/#produtos"
            className="text-[12px] font-medium uppercase tracking-[0.05em] text-cream/70 hover:text-cream transition-colors pb-1 hover:border-b hover:border-dashed hover:border-cork-border"
          >
            Coleção
          </a>
          <a
            href="/#avaliacoes"
            className="text-[12px] font-medium uppercase tracking-[0.05em] text-cream/70 hover:text-cream transition-colors pb-1 hover:border-b hover:border-dashed hover:border-cork-border"
          >
            Depoimentos
          </a>
          <a
            href="/#contato"
            className="text-[12px] font-medium uppercase tracking-[0.05em] text-cream/70 hover:text-cream transition-colors pb-1 hover:border-b hover:border-dashed hover:border-cork-border"
          >
            Atendimento
          </a>
        </nav>

        {/* AÇÕES: FAVORITOS, SACULA E CONTA */}
        <div className="flex items-center gap-4">
          {/* FAVORITOS */}
          <Link
            to="/favoritos"
            aria-label="Ver favoritos"
            className="relative p-2 text-cream/70 hover:text-cream transition"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={favoritos.length > 0 ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {favoritos.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-ember text-canvas text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-medium">
                {favoritos.length}
              </span>
            )}
          </Link>

          {/* SACOLA / CARRINHO (Botão Ghost com contorno Cream) */}
          <Link
            to="/carrinho"
            className="flex items-center gap-2.5 px-4 py-[7.5px] rounded-ghost border border-cream text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream/10 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            {totalItens > 0 ? (
              <span>
                {totalItens} · R$ {totalValor}
              </span>
            ) : (
              <span>Sacola</span>
            )}
          </Link>

          {/* CONTA */}
          {cliente ? (
            <div className="hidden md:flex items-center gap-3 pl-3 border-l border-dashed border-cork-border">
              <Link
                to="/minha-conta"
                className="text-[12px] font-medium uppercase text-cream hover:text-ember transition"
              >
                {cliente.nome?.split(" ")[0]}
              </Link>
              <button
                type="button"
                onClick={logout}
                className="text-[10px] font-medium uppercase text-cream/40 hover:text-ember transition cursor-pointer"
              >
                Sair
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden md:block text-[12px] font-medium uppercase text-cream/80 hover:text-cream px-2 py-1 transition"
            >
              Entrar
            </Link>
          )}

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            aria-label="Menu principal"
            onClick={() => setMenuAberto(!menuAberto)}
            className="md:hidden p-2 text-cream hover:bg-surface/50 rounded-lg transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              {menuAberto ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuAberto && (
        <div className="md:hidden bg-canvas border-t border-dashed border-cork-border px-6 py-6 flex flex-col gap-5 animate-fade-in">
          <a
            href="/#produtos"
            onClick={() => setMenuAberto(false)}
            className="text-[13px] font-medium uppercase text-cream/80 hover:text-cream tracking-wide"
          >
            Coleção
          </a>
          <a
            href="/#avaliacoes"
            onClick={() => setMenuAberto(false)}
            className="text-[13px] font-medium uppercase text-cream/80 hover:text-cream tracking-wide"
          >
            Depoimentos
          </a>
          <a
            href="/#contato"
            onClick={() => setMenuAberto(false)}
            className="text-[13px] font-medium uppercase text-cream/80 hover:text-cream tracking-wide"
          >
            Atendimento
          </a>

          <div className="pt-4 border-t border-dashed border-cork-border flex flex-col gap-4">
            {cliente ? (
              <>
                <Link
                  to="/minha-conta"
                  onClick={() => setMenuAberto(false)}
                  className="text-[13px] font-medium uppercase text-cream hover:text-ember"
                >
                  Minha Conta ({cliente.nome?.split(" ")[0]})
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMenuAberto(false);
                  }}
                  className="text-[11px] font-medium uppercase text-cream/40 text-left"
                >
                  Sair da Conta
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuAberto(false)}
                className="text-[13px] font-medium uppercase text-cream hover:text-ember"
              >
                Entrar / Cadastrar
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}