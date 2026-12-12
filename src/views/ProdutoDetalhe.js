import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import { useCarrinho } from "../context/CarrinhoContext";
import { useAuth } from "../context/AuthContext";

export default function ProdutoDetalhe() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fotoAtiva, setFotoAtiva] = useState(0);
  const [varianteSelecionada, setVarianteSelecionada] = useState(0);
  const { addToCart } = useCarrinho();
  const { cliente } = useAuth();

  useEffect(() => {
    api
      .get("/api/produtos")
      .then((res) => {
        const encontrado = res.data.find((p) => p.id === parseInt(id));
        setProduto(encontrado || null);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro ao carregar produto:", err);
        setLoading(false);
      });
  }, [id]);

  const toggleDesejo = async () => {
    if (!cliente) {
      alert("Faça login para salvar este item nos desejos.");
      return;
    }

    try {
      await api.post("/api/desejos", { produto_id: produto.id });
      alert("Item adicionado à sua lista de desejos.");
    } catch (err) {
      alert("Não foi possível salvar o item.");
    }
  };

  const isDesejo = () => false;

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas flex items-center justify-center font-display">
        <div className="text-[12px] font-medium uppercase tracking-[0.25em] text-cream/70 animate-pulse">
          Carregando espécime...
        </div>
      </div>
    );
  }

  if (!produto) {
    return (
      <div className="min-h-screen bg-canvas py-32 text-center font-display px-6">
        <h2 className="text-heading font-medium leading-[0.9] text-cream mb-6">
          Espécime Não Encontrado
        </h2>
        <Link
          to="/"
          className="text-[12px] font-medium uppercase tracking-wider text-ember hover:underline"
        >
          ← Retornar à Coleção
        </Link>
      </div>
    );
  }

  const variantes =
    produto.variantes && produto.variantes.length > 0
      ? produto.variantes
      : [{ tamanho: "", preco: produto.preco, estoque: produto.estoque }];

  const varianteAtual = variantes[varianteSelecionada] || variantes[0];
  const estoqueEsgotado = varianteAtual.estoque <= 0;

  const fotos =
    produto.imagens && produto.imagens.length > 0
      ? produto.imagens
      : ["https://i.ibb.co/0jG4vK8/geleia-maracuja.jpg"];

  return (
    <div className="min-h-screen bg-canvas text-cream py-12 px-6 font-display">
      <div className="container mx-auto max-w-6xl">
        {/* NAVEGAÇÃO DE VOLTA */}
        <Link
          to="/#produtos"
          className="inline-flex items-center text-[11px] font-medium uppercase tracking-[0.15em] text-cream/60 hover:text-cream mb-8 transition-colors"
        >
          ← Retornar à Coleção
        </Link>

        {/* CONTAINER EDITORIAL DO PRODUTO */}
        <div className="border border-dashed border-cork-border rounded-card bg-surface/20 overflow-hidden grid lg:grid-cols-12 gap-0">
          {/* GALERIA DE FOTOS (VOID REVEAL) */}
          <div className="lg:col-span-6 relative border-b lg:border-b-0 lg:border-r border-dashed border-cork-border bg-canvas flex flex-col justify-between">
            <div className="relative aspect-square flex items-center justify-center p-8 overflow-hidden">
              <img
                src={fotos[fotoAtiva]}
                alt={produto.nome}
                className="w-full h-full object-contain filter contrast-105 brightness-95"
              />

              {/* BADGES METADADOS */}
              <div className="absolute top-6 left-6 flex flex-col gap-2 z-10">
                {produto.badge && (
                  <span className="bg-canvas/90 border border-cork-border text-cream text-[9px] font-medium uppercase tracking-[0.15em] px-3 py-1">
                    {produto.badge}
                  </span>
                )}
                {estoqueEsgotado && (
                  <span className="bg-canvas border border-ember text-ember text-[9px] font-medium uppercase tracking-[0.15em] px-3 py-1">
                    Lote Esgotado
                  </span>
                )}
              </div>

              {/* BOTÃO DESEJO / FAVORITO */}
              <button
                type="button"
                aria-label="Salvar nos desejos"
                onClick={toggleDesejo}
                className="absolute top-6 right-6 z-10 p-2.5 rounded-full border border-cork-border bg-canvas/80 text-cream/70 hover:text-cream transition-colors"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill={isDesejo() ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>

            {/* MINIATURAS */}
            {fotos.length > 1 && (
              <div className="grid grid-cols-5 gap-2 p-4 border-t border-dashed border-cork-border bg-surface/10">
                {fotos.map((foto, i) => (
                  <button
                    key={i}
                    onClick={() => setFotoAtiva(i)}
                    className={`aspect-square overflow-hidden border transition-all ${
                      fotoAtiva === i
                        ? "border-cream opacity-100"
                        : "border-cork-border opacity-50 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={foto}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PAINEL DE INFORMAÇÕES */}
          <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-between">
            <div>
              <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-ember mb-3">
                Identificador: QS-{String(produto.id).padStart(4, "0")}
              </span>

              <h1 className="text-heading font-medium leading-[0.9] uppercase text-cream mb-6">
                {produto.nome}
              </h1>

              {/* VARIANTE / MEDIDA */}
              {variantes.length > 1 && (
                <div className="mb-8">
                  <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-cream/60 mb-3">
                    Formato / Gramatura:
                  </p>
                  <div className="flex gap-2.5 flex-wrap">
                    {variantes.map((v, i) => (
                      <button
                        key={i}
                        onClick={() => setVarianteSelecionada(i)}
                        disabled={v.estoque <= 0}
                        className={`px-5 py-2.5 rounded-ghost text-[11px] font-medium uppercase tracking-wider transition-colors border ${
                          varianteSelecionada === i
                            ? "bg-surface text-cream border-cream"
                            : v.estoque <= 0
                              ? "border-cork-border text-cream/20 cursor-not-allowed bg-transparent"
                              : "border-cork-border text-cream/70 hover:text-cream hover:border-cream/40"
                        }`}
                      >
                        {v.tamanho} {v.estoque <= 0 ? "(Esgotado)" : ""}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* PREÇO E DISPONIBILIDADE */}
              <div className="mb-8 pb-6 border-b border-dashed border-cork-border">
                <div className="text-[36px] sm:text-[44px] font-medium leading-none text-cream">
                  R$ {parseFloat(varianteAtual.preco).toFixed(2)}
                </div>
                <div className="text-[11px] font-legal uppercase tracking-wider text-cream/50 mt-2">
                  {estoqueEsgotado
                    ? "Produção temporariamente suspensa neste lote"
                    : `${varianteAtual.estoque} unidades disponíveis no atelier`}
                </div>
              </div>

              {/* DESCRIÇÃO EM VOZ EDITORIAL (MIXED CASE WEIGHT 400) */}
              <div className="mb-10">
                <p className="text-[16px] sm:text-[18px] font-normal leading-relaxed text-cream/80">
                  {produto.descricao}
                </p>
              </div>
            </div>

            {/* AÇÃO PRINCIPAL: BOTÃO PREENCHIDO (ÚNICO POR SEÇÃO) */}
            <div>
              <button
                type="button"
                onClick={() =>
                  !estoqueEsgotado &&
                  addToCart({
                    ...produto,
                    ...varianteAtual,
                    tamanho: varianteAtual.tamanho,
                  })
                }
                disabled={estoqueEsgotado}
                className={`w-full py-4 rounded-pill text-[12px] font-medium uppercase tracking-wider transition-colors ${
                  estoqueEsgotado
                    ? "bg-cork-border/40 text-cream/30 border border-cork-border cursor-not-allowed"
                    : "bg-surface text-cream hover:bg-surface/80 border border-cream"
                }`}
              >
                {estoqueEsgotado ? "Lote Indisponível" : "Adicionar à Sacola"}
              </button>

              <div className="mt-6 flex justify-between items-center text-[10px] font-legal uppercase tracking-widest text-cream/40 pt-4 border-t border-dashed border-cork-border">
                <span>Envio Nacional</span>
                <span>Fórmula 100% Botânica</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}