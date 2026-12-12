import React, { useState, useEffect } from "react";
import api from "../services/api";
import ProductCard from "../components/product/ProductCard";
import LoadingQueen from "../components/LoadingQueen";

export default function Home() {
  const [produtos, setProdutos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoria, setCategoria] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/produtos")
      .then((res) => {
        setProdutos(
          res.data.map((p) => ({ ...p, estoque: parseInt(p.estoque) || 0 })),
        );
        setLoading(false);
      })
      .catch(() => setLoading(false));

    api
      .get("/api/categorias")
      .then((res) => {
        setCategorias(
          res.data.map((cat) =>
            cat
              .trim()
              .toLowerCase()
              .replace(/\b\w/g, (l) => l.toUpperCase()),
          ),
        );
      })
      .catch(() => setCategorias(["Geleia De Banho", "Sabonete"]));
  }, []);

  const filtered =
    categoria === "all"
      ? produtos
      : produtos.filter(
          (p) => p.categoria?.trim().toLowerCase() === categoria.toLowerCase(),
        );

  if (loading) return <LoadingQueen />;

  return (
    <div className="bg-canvas text-cream">
      {/* HERO SECTION — EDITORIAL VOID MODE */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 overflow-hidden border-b border-dashed border-cork-border">
        {/* Camada sutil de vídeo de fundo com tom escuro sobreposto */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none filter contrast-125 brightness-75"
        >
          <source src="/videos/fundo-hero.mp4" type="video/mp4" />
        </video>

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center py-24">
          <span className="text-[11px] font-medium text-ember tracking-[0.2em] uppercase mb-6">
            Edição Botânica · Feito à Mão em Minas Gerais
          </span>

          {/* Heading Escultural (Linha 0.9, Maiúsculo) */}
          <h1 className="text-display sm:text-[68px] md:text-[80px] font-medium uppercase leading-[0.9] text-cream mb-8 tracking-normal">
            SE CUIDAR <br />
            É REINAR.
          </h1>

          {/* O único bloco em estilo conversacional (29px, 400, Mixed Case) */}
          <p className="text-[20px] sm:text-editorial-body text-cream/90 max-w-2xl mx-auto leading-editorial font-normal mb-12">
            Sabonetes artesanais e geleias de banho 100% vegetais. Transformando
            a rotina do banho em um silêncio restaurador.
          </p>

          {/* Linha de Ações: 1 Botão Sólido + 1 Botão Ghost */}
          <div className="flex gap-4 flex-wrap justify-center items-center">
            <a
              href="#produtos"
              className="px-8 py-3.5 rounded-pill bg-surface text-cream text-[12px] font-medium uppercase tracking-wider hover:bg-surface/80 transition-colors"
            >
              Explorar Coleção
            </a>
            <a
              href="#contato"
              className="px-8 py-[13px] rounded-ghost border border-cream text-cream text-[12px] font-medium uppercase tracking-wider hover:bg-cream/10 transition-colors"
            >
              Atendimento Direto
            </a>
          </div>
        </div>

        {/* Marcador Vertical Flutuante na Margem Direita */}
        <div className="hidden lg:block absolute right-8 bottom-16 rotate-90 origin-right text-[10px] font-legal text-cream/30 tracking-[0.2em] uppercase select-none">
          QS // LOTE CONTÍNUO — MG
        </div>
      </section>

      {/* FILTROS DE CATEGORIA (Hairline minimalista com separação tracejada) */}
      <section className="sticky top-20 z-40 bg-canvas/95 backdrop-blur-md border-b border-dashed border-cork-border py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 overflow-x-auto pb-1 scrollbar-none">
            <button
              type="button"
              onClick={() => setCategoria("all")}
              className={`shrink-0 px-5 py-2 rounded-ghost text-[11px] font-medium uppercase tracking-wider transition-colors ${
                categoria === "all"
                  ? "bg-surface text-cream"
                  : "border border-cork-border text-cream/60 hover:text-cream hover:border-cream/40"
              }`}
            >
              Todos os Produtos
            </button>
            {categorias.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoria(cat)}
                className={`shrink-0 px-5 py-2 rounded-ghost text-[11px] font-medium uppercase tracking-wider transition-colors ${
                  categoria === cat
                    ? "bg-surface text-cream"
                    : "border border-cork-border text-cream/60 hover:text-cream hover:border-cream/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GRADE DE PRODUTOS */}
      <section id="produtos" className="py-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-3 mb-12 pb-6 border-b border-dashed border-cork-border">
            <div>
              <p className="text-[11px] font-medium text-ember uppercase tracking-[0.2em] mb-2">
                Acervo
              </p>
              <h2 className="text-heading font-medium leading-[0.9] text-cream">
                Nossos Produtos
              </h2>
            </div>
            <p className="text-[12px] font-legal uppercase text-cream/40">
              {filtered.length} {filtered.length === 1 ? "Item" : "Itens"} em exibição
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-cork-border rounded-card">
              <p className="text-cream/40 text-[13px] uppercase font-medium tracking-wider">
                Nenhum produto cadastrado nesta categoria no momento.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filtered.map((produto) => (
                <ProductCard key={produto.id} produto={produto} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section id="avaliacoes" className="py-24 px-6 border-t border-dashed border-cork-border bg-canvas">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="text-[11px] font-medium text-ember uppercase tracking-[0.2em] block mb-3">
              Registros
            </span>
            <h2 className="text-heading font-medium leading-[0.9] text-cream">
              Avaliações de Clientes
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                nome: "Ana Paula",
                texto:
                  "A geleia de banho é simplesmente incrível. Minha pele manteve hidratação o dia todo. Textura sem igual.",
              },
              {
                nome: "Carla S.",
                texto:
                  "Aroma botânico autêntico e suave. Já estou no terceiro pedido e a qualidade segue irretocável.",
              },
              {
                nome: "Fernanda M.",
                texto:
                  "Apresentação cuidadosa e sabonete com espuma rica e cremosa. Superou completamente as expectativas.",
              },
            ].map((av, i) => (
              <div
                key={i}
                className="border border-dashed border-cork-border rounded-card p-8 flex flex-col justify-between bg-surface/20"
              >
                <p className="text-[15px] font-normal text-cream/80 leading-relaxed mb-8">
                  "{av.texto}"
                </p>
                <div className="pt-4 border-t border-dashed border-cork-border flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-cream">
                    {av.nome}
                  </span>
                  <span className="text-[10px] font-legal text-ember uppercase">
                    Verificado
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO / ATENDIMENTO */}
      <section id="contato" className="py-24 px-6 border-t border-dashed border-cork-border">
        <div className="container mx-auto max-w-3xl text-center">
          <span className="text-[11px] font-medium text-ember uppercase tracking-[0.2em] block mb-3">
            Canal Direto
          </span>
          <h2 className="text-heading font-medium leading-[0.9] text-cream mb-6">
            Fale Conosco
          </h2>
          <p className="text-cream/70 text-[16px] leading-relaxed mb-10 max-w-lg mx-auto">
            Dúvidas sobre formulações, encomendas personalizadas ou lotes
            especiais. Estamos à disposição.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5531972552077"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-pill bg-surface text-cream text-[12px] font-medium uppercase tracking-wider hover:bg-surface/80 transition-colors"
            >
              WhatsApp Atelier
            </a>
            <a
              href="mailto:contato@queenstore.store"
              className="px-8 py-[13px] rounded-ghost border border-cream text-cream text-[12px] font-medium uppercase tracking-wider hover:bg-cream/10 transition-colors"
            >
              contato@queenstore.store
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}