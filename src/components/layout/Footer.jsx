import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Footer() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  if (isAdminRoute) return null;

  return (
    <footer className="bg-canvas text-cream border-t border-dashed border-cork-border py-16 px-6 font-display">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 mb-16">
          {/* IDENTIDADE / ATELIER */}
          <div>
            <div className="mb-4">
              <span className="text-[18px] font-medium tracking-[0.08em] uppercase block text-cream">
                QUEEN STORE
              </span>
              <span className="text-[9px] font-medium text-ember tracking-[0.25em] uppercase mt-1 block">
                Atelier Botânico
              </span>
            </div>
            <p className="text-cream/60 text-[14px] leading-relaxed max-w-xs font-normal">
              Cosméticos artesanais e botânicos desenvolvidos em pequenos lotes
              manuais para uma experiência diária de restauração.
            </p>
          </div>

          {/* NAVEGAÇÃO ESTRUTURAL */}
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] mb-4 text-cream/40">
              Navegação
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href="/#produtos"
                className="text-[12px] uppercase font-medium text-cream/70 hover:text-cream transition-colors"
              >
                Coleção
              </a>
              <a
                href="/#avaliacoes"
                className="text-[12px] uppercase font-medium text-cream/70 hover:text-cream transition-colors"
              >
                Depoimentos
              </a>
              <a
                href="/#contato"
                className="text-[12px] uppercase font-medium text-cream/70 hover:text-cream transition-colors"
              >
                Atendimento
              </a>
              <Link
                to="/privacidade"
                className="text-[12px] uppercase font-medium text-cream/70 hover:text-cream transition-colors"
              >
                Privacidade
              </Link>
              <Link
                to="/termos"
                className="text-[12px] uppercase font-medium text-cream/70 hover:text-cream transition-colors"
              >
                Termos
              </Link>
            </div>
          </div>

          {/* CANAIS DIRETOS */}
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] mb-4 text-cream/40">
              Canais Diretos
            </p>
            <div className="flex flex-col gap-2.5 text-[12px] font-medium uppercase text-cream/70">
              <p className="text-cream/50">Segunda a Sábado · 09h às 18h</p>
              <a
                href="mailto:contato@queenstore.store"
                className="hover:text-cream transition-colors lowercase"
              >
                contato@queenstore.store
              </a>
              <a
                href="https://wa.me/5531972552077"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ember hover:text-cream transition-colors mt-2"
              >
                (31) 97255-2077 (WhatsApp) →
              </a>
            </div>
          </div>
        </div>

        {/* NOTA DE RODAPÉ / COMPLIANCE MICRO-TYPE */}
        <div className="border-t border-dashed border-cork-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-cream/40 text-[10px] font-legal uppercase tracking-wider">
            © 2026 Queen Store. Todos os direitos reservados.
          </p>
          <p className="text-cream/40 text-[10px] font-legal uppercase tracking-wider">
            Belo Horizonte · Minas Gerais
          </p>
        </div>
      </div>
    </footer>
  );
}