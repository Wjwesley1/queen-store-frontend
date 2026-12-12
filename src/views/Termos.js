import React from "react";
import { Link } from "react-router-dom";

export default function Termos() {
  return (
    <div className="min-h-screen bg-canvas text-cream py-16 px-6 font-display">
      <div className="container mx-auto max-w-4xl">
        {/* NAVEGAÇÃO DE TOPO */}
        <Link
          to="/"
          className="inline-flex items-center text-[11px] font-medium uppercase tracking-[0.15em] text-cream/60 hover:text-cream mb-8 transition-colors"
        >
          ← Retornar à Loja
        </Link>

        {/* CONTAINER EDITORIAL */}
        <div className="border border-dashed border-cork-border rounded-card bg-surface/20 p-8 sm:p-14">
          {/* CABEÇALHO */}
          <div className="mb-12 pb-8 border-b border-dashed border-cork-border text-center">
            <span className="text-[10px] font-medium text-ember tracking-[0.25em] uppercase mb-3 block">
              Documento Institucional // 01
            </span>
            <h1 className="text-display sm:text-[56px] font-medium uppercase leading-[0.9] text-cream mb-6">
              Termos de Uso
            </h1>
            <p className="text-cream/80 text-[16px] sm:text-[18px] max-w-2xl mx-auto leading-relaxed font-normal">
              Diretrizes de navegação, aquisição e compromisso mútuo entre o
              atelier Queen Store e seus clientes.
            </p>
          </div>

          {/* ARTIGOS E CLÁUSULAS */}
          <div className="space-y-10 text-[14px] sm:text-[15px] leading-relaxed text-cream/80 font-normal">
            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">01 //</span> Aceitação dos Termos
              </h2>
              <p>
                Ao navegar ou formalizar solicitações de pedidos no domínio{" "}
                <span className="text-cream font-medium">queenstore.store</span>,
                o usuário declara ciência e aceitação integral das presentes
                disposições e de nossa Política de Privacidade.
              </p>
            </section>

            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">02 //</span> Natureza dos Produtos e Pedidos
              </h2>
              <ul className="space-y-2 mt-3 list-none pl-0">
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    Todas as formulações são artesanais e botânicas, manufaturadas
                    manualmente com insumos vegetais puros.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    As fotografias têm caráter de registro estético do lote; pequenas
                    variações organolépticas, de cor ou formato são inerentes ao
                    processo manual.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    Os valores podem ser ajustados sem aviso prévio, permanecendo
                    inalterado o montante fixado no ato de confirmação do pedido.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    O estoque de sabonetes reflete lotes curados em tempo real; as
                    geleias de banho são formuladas sob demanda artesanal.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">03 //</span> Pagamento
              </h2>
              <p>
                O processamento das reservas e separação do lote ocorre
                estritamente mediante a confirmação da transação via Pix.
              </p>
            </section>

            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">04 //</span> Manufatura e Logística
              </h2>
              <ul className="space-y-2 mt-3 list-none pl-0">
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    Prazo de formulação e cura: até 10 dias úteis após a
                    confirmação da transação.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>Despacho em âmbito nacional via Correios.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    Isenção de taxa de entrega em seleções a partir de R$ 150,00.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    Prazos de transporte variam conforme localização geográfica e
                    modalidade logística.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">05 //</span> Trocas e Devoluções
              </h2>
              <p>
                Em conformidade com o Código de Defesa do Consumidor, o cliente
                dispõe de até 7 dias corridos após o recebimento para registrar
                intenção de devolução. O item deve permanecer lacrado, sem sinais de
                uso e em sua embalagem protetora original.
              </p>
            </section>

            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">06 //</span> Responsabilidade e Uso
              </h2>
              <p>
                A Queen Store não assume responsabilidade por reações decorrentes
                do uso em desacordo com as instruções informadas em cada
                rotulagem. Recomenda-se teste de sensibilidade dérmica prévio.
              </p>
            </section>

            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">07 //</span> Atualizações Contratuais
              </h2>
              <p>
                As cláusulas poderão ser revisadas periodicamente para
                acompanhar adequações legais ou de processos operacionais do atelier.
              </p>
            </section>

            <div className="pt-8 border-t border-dashed border-cork-border text-center">
              <p className="text-[10px] font-legal uppercase tracking-[0.2em] text-cream/40">
                Última revisão formal: 20 de Dezembro de 2025 // Belo Horizonte - MG
              </p>
            </div>
          </div>

          {/* BOTÃO DE AÇÃO */}
          <div className="text-center mt-12">
            <Link
              to="/"
              className="inline-block px-10 py-4 rounded-pill bg-surface border border-cream text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
            >
              Voltar ao Atelier
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}