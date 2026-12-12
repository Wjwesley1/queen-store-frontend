import React from "react";
import { Link } from "react-router-dom";

export default function Privacidade() {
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
              Documento Institucional // 02
            </span>
            <h1 className="text-display sm:text-[56px] font-medium uppercase leading-[0.9] text-cream mb-6">
              Política de Privacidade
            </h1>
            <p className="text-cream/80 text-[16px] sm:text-[18px] max-w-2xl mx-auto leading-relaxed font-normal">
              Tratamento criterioso de registros, segurança de navegação e
              conformidade com as diretrizes da LGPD.
            </p>
          </div>

          {/* CONTEÚDO PRINCIPAL */}
          <div className="space-y-10 text-[14px] sm:text-[15px] leading-relaxed text-cream/80 font-normal">
            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">01 //</span> Registros Coletados
              </h2>
              <p className="mb-3">
                Para viabilizar a entrega e o acompanhamento das formulações,
                armazenamos exclusivamente dados indispensáveis à operação:
              </p>
              <ul className="space-y-2 list-none pl-0">
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    <strong className="font-medium text-cream">Nome Completo:</strong> emissão da ficha de pedido e identificação postal.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    <strong className="font-medium text-cream">E-mail:</strong> confirmações transacionais e comunicados de catálogo (quando autorizados).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    <strong className="font-medium text-cream">Contato Telefônico / WhatsApp:</strong> alinhamento de logística e código de rastreamento.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    <strong className="font-medium text-cream">Histórico da Sacola:</strong> persistência de itens e aprimoramento da experiência.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>
                    <strong className="font-medium text-cream">Cookies Técnicos:</strong> telemetria estrita para estabilidade da loja.
                  </span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">02 //</span> Finalidade do Tratamento
              </h2>
              <ul className="space-y-2 list-none pl-0">
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>Processar, despachar e rastrear pedidos em trânsito.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>Atendimento consultivo direto pelo canal do atelier.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>Cumprimento de obrigações tributárias e operacionais.</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">03 //</span> Direitos do Titular (LGPD)
              </h2>
              <p className="mb-3">
                Em alinhamento com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018),
                o titular poderá, a qualquer tempo:
              </p>
              <ul className="space-y-2 list-none pl-0 mb-4">
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>Solicitar extrato dos dados armazenados.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>Requerer retificação de cadastros inconsistentes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-ember">—</span>
                  <span>Solicitar revogação de consentimento e expurgo de dados.</span>
                </li>
              </ul>
              <p>
                As solicitações devem ser enviadas diretamente para{" "}
                <a
                  href="mailto:contato@queenstore.store"
                  className="text-cream underline hover:text-ember transition-colors"
                >
                  contato@queenstore.store
                </a>{" "}
                ou via WhatsApp oficial: (31) 97255-2077.
              </p>
            </section>

            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">04 //</span> Segurança da Informação
              </h2>
              <p>
                Adotamos protocolos de criptografia e controles de acesso para
                salvaguardar as credenciais e dados pessoais. A Queen Store não
                comercializa nem compartilha dados com terceiros para fins de
                prospecção externa.
              </p>
            </section>

            <section>
              <h2 className="text-[16px] font-medium uppercase tracking-wide text-cream mb-3 flex items-center gap-2">
                <span className="text-ember font-legal">05 //</span> Vigência e Alterações
              </h2>
              <p>
                Quaisquer atualizações que modifiquem a dinâmica de tratamento
                serão refletidas nesta publicação e notificadas nos canais oficiais.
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