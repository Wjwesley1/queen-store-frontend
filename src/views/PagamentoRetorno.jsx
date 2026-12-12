import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCarrinho } from "../context/CarrinhoContext";
import api from "../services/api";

export default function PagamentoRetorno() {
  const location = useLocation();
  const { carregarCarrinho } = useCarrinho();
  const [status, setStatus] = useState("verificando");
  const [tentativa, setTentativa] = useState(0);
  const [pedidoId, setPedidoId] = useState("");

  useEffect(() => {
    const parametros = new URLSearchParams(location.search);
    const id = parametros.get("pedido_id");
    const transactionNsu = parametros.get("transaction_nsu");
    const slug = parametros.get("slug");
    setPedidoId(id || "");

    if (!id || !/^\d+$/.test(id) || !transactionNsu || !slug) {
      setStatus("sem_dados");
      return;
    }

    let ativo = true;
    setStatus("verificando");
    api
      .post(`/api/pedidos/${id}/pagamento`, {
        transaction_nsu: transactionNsu,
        slug,
      })
      .then((response) => {
        if (!ativo) return;
        const pagamentoConfirmado =
          response.data?.status_pagamento === "pago";
        setStatus(pagamentoConfirmado ? "pago" : "pendente");
        if (pagamentoConfirmado) carregarCarrinho();
      })
      .catch((error) => {
        console.error("Erro ao verificar pagamento:", error);
        if (ativo) setStatus("erro");
      });

    return () => {
      ativo = false;
    };
  }, [location.search, tentativa, carregarCarrinho]);

  const titulos = {
    pago: "Pagamento confirmado",
    verificando: "Verificando pagamento",
    erro: "Não foi possível confirmar",
    sem_dados: "Não recebemos os dados de confirmação",
    pendente: "Pagamento em processamento",
  };
  const descricoes = {
    pago: `Seu pedido #${pedidoId} foi confirmado. Obrigado por comprar na Queen Store!`,
    verificando: "Estamos confirmando o pagamento com a InfinitePay.",
    erro: "O pagamento pode ter sido aprovado, mas não conseguimos consultar a InfinitePay agora. Tente verificar novamente.",
    sem_dados:
      "Se você concluiu o pagamento, entre em contato com a Queen Store para confirmarmos seu pedido.",
    pendente:
      "A confirmação ainda não chegou. Aguarde alguns instantes e verifique novamente.",
  };

  return (
    <div className="min-h-screen bg-canvas text-cream py-32 px-6 flex items-center justify-center">
      <div className="max-w-xl w-full text-center">
        <span className="text-[10px] font-medium text-ember tracking-[0.2em] uppercase mb-4 block">
          Queen Store
        </span>
        <h1 className="text-heading font-medium uppercase mb-6">
          {titulos[status]}
        </h1>
        <p role="status" className="text-cream/60 text-[15px] leading-relaxed mb-10">
          {descricoes[status]}
        </p>

        {(status === "pendente" || status === "erro") && (
          <button
            type="button"
            onClick={() => setTentativa((valor) => valor + 1)}
            className="px-8 py-3.5 rounded-pill bg-surface text-cream border border-cream text-[12px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors mr-3"
          >
            Verificar novamente
          </button>
        )}

        {status !== "verificando" && (
          <Link
            to="/"
            className="inline-block px-8 py-3.5 rounded-pill bg-surface text-cream border border-cork-border text-[12px] font-medium uppercase tracking-wider hover:border-cream transition-colors"
          >
            Voltar à loja
          </Link>
        )}
      </div>
    </div>
  );
}
