import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCarrinho } from "../context/CarrinhoContext";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export default function Carrinho() {
  const { carrinho, carregarCarrinho } = useCarrinho();
  const { cliente } = useAuth();

  const [modalAberto, setModalAberto] = useState(false);
  const [dadosCliente, setDadosCliente] = useState({
    nome: "",
    email: "",
    whatsapp: "",
    endereco: "",
    cep: "",
    cidade: "",
    estado: "",
    complemento: "",
  });

  const [isLoadingDados, setIsLoadingDados] = useState(false);
  const [isFinalizando, setIsFinalizando] = useState(false);
  const [erroCheckout, setErroCheckout] = useState("");

  useEffect(() => {
    if (cliente && modalAberto) {
      setIsLoadingDados(true);
      api
        .get("/api/cliente/dados")
        .then((res) => {
          setDadosCliente(res.data || {});
          setIsLoadingDados(false);
        })
        .catch((err) => {
          console.error("Erro ao carregar dados do cliente:", err);
          setIsLoadingDados(false);
        });
    }
  }, [cliente, modalAberto]);

  const updateQuantidade = async (produto_id, novaQuantidade) => {
    try {
      if (novaQuantidade < 1) {
        await api.delete(`/api/carrinho/${produto_id}`);
      } else {
        await api.put(`/api/carrinho/${produto_id}`, {
          quantidade: novaQuantidade,
        });
      }
      carregarCarrinho();
    } catch (err) {
      console.error("Erro ao atualizar quantidade:", err);
    }
  };

  const total = carrinho
    .reduce(
      (sum, item) => sum + (parseFloat(item.preco) || 0) * item.quantidade,
      0,
    )
    .toFixed(2);

  const salvarPedidoEFinalizar = async () => {
    if (!dadosCliente.nome || !dadosCliente.whatsapp) {
      setErroCheckout("Por favor, preencha o Nome e WhatsApp.");
      return;
    }

    if (dadosCliente.email && !isValidEmail(dadosCliente.email)) {
      setErroCheckout("Insira um endereço de e-mail válido.");
      return;
    }

    setErroCheckout("");
    setIsFinalizando(true);
    try {
      const response = await api.post("/api/pedidos", {
        cliente_nome: dadosCliente.nome,
        cliente_whatsapp: dadosCliente.whatsapp.replace(/\D/g, ""),
        cliente_email: dadosCliente.email || "Não informado",
      });

      if (!response.data?.checkout_url) {
        throw new Error("O link de pagamento não foi recebido.");
      }
      window.location.assign(response.data.checkout_url);
    } catch (err) {
      console.error("Erro ao iniciar checkout:", err);
      setErroCheckout(
        err.response?.data?.erro ||
          "Não foi possível iniciar o pagamento. Tente novamente.",
      );
      setIsFinalizando(false);
    }
  };

  if (carrinho.length === 0) {
    return (
      <div className="min-h-screen bg-canvas text-cream py-32 text-center flex flex-col items-center justify-center px-6 font-display">
        <span className="text-[10px] font-medium text-ember tracking-[0.2em] uppercase mb-4">
          Status de Sacola
        </span>
        <h1 className="text-heading font-medium leading-[0.9] uppercase mb-6">
          Sua Sacola Está Vazia
        </h1>
        <p className="text-cream/60 max-w-md text-[15px] mb-10 leading-relaxed font-normal">
          Nenhum sabonete artesanal ou geleia de banho selecionado no momento.
        </p>
        <Link
          to="/#produtos"
          className="px-8 py-3.5 rounded-pill bg-surface text-cream border border-cream text-[12px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
        >
          Explorar o Acervo
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-cream py-16 px-6 font-display">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-12 pb-6 border-b border-dashed border-cork-border flex flex-col sm:flex-row justify-between sm:items-end gap-3">
          <div>
            <span className="text-[10px] font-medium text-ember tracking-[0.2em] uppercase mb-2 block">
              Revisão de Itens
            </span>
            <h1 className="text-heading font-medium leading-[0.9] uppercase text-cream">
              Sua Sacola
            </h1>
          </div>
          <span className="text-[11px] font-legal uppercase text-cream/40">
            {carrinho.length} {carrinho.length === 1 ? "Registro" : "Registros"}
          </span>
        </div>

        {/* LISTA DE ITENS */}
        <div className="border border-dashed border-cork-border rounded-card bg-surface/20 overflow-hidden mb-8">
          {carrinho.map((item) => (
            <div
              key={item.produto_id}
              className="flex flex-col sm:flex-row items-center gap-6 p-6 border-b border-dashed border-cork-border last:border-b-0 hover:bg-surface/30 transition-colors"
            >
              <div
                className="w-20 h-20 bg-cover bg-center rounded-card border border-cork-border flex-shrink-0 bg-canvas"
                style={{
                  backgroundImage: `url(${item.imagem || "https://i.ibb.co/0jG4vK8/geleia-maracuja.jpg"})`,
                }}
              />

              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-[14px] font-medium uppercase tracking-wide text-cream mb-1">
                  {item.nome}
                </h3>
                <p className="text-[12px] font-legal text-cream/50">
                  R$ {parseFloat(item.preco).toFixed(2)} cada
                </p>
              </div>

              {/* CONTROLES DE QUANTIDADE */}
              <div className="flex items-center gap-2 border border-cork-border rounded-ghost px-2 py-1 bg-canvas">
                <button
                  type="button"
                  onClick={() =>
                    updateQuantidade(item.produto_id, item.quantidade - 1)
                  }
                  className="w-7 h-7 flex items-center justify-center text-cream/70 hover:text-cream text-[14px]"
                >
                  −
                </button>
                <span className="w-8 text-center text-[12px] font-medium text-cream">
                  {item.quantidade}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateQuantidade(item.produto_id, item.quantidade + 1)
                  }
                  className="w-7 h-7 flex items-center justify-center text-cream/70 hover:text-cream text-[14px]"
                >
                  +
                </button>
              </div>

              <div className="text-center sm:text-right min-w-[100px]">
                <p className="text-[15px] font-medium text-cream">
                  R$ {(parseFloat(item.preco) * item.quantidade).toFixed(2)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => updateQuantidade(item.produto_id, 0)}
                className="text-[10px] font-medium uppercase tracking-widest text-cream/40 hover:text-ember transition-colors"
              >
                Remover
              </button>
            </div>
          ))}

          {/* TOTAL E FINALIZAÇÃO */}
          <div className="p-8 border-t border-dashed border-cork-border bg-surface/30 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cream/50 mb-1">
                Subtotal Calculado
              </p>
              <p className="text-[32px] sm:text-[40px] font-medium leading-none text-cream">
                R$ {total}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setModalAberto(true)}
              className="w-full sm:w-auto px-10 py-4 rounded-pill bg-surface border border-cream text-cream text-[12px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
            >
              Concluir Pedido
            </button>
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/#produtos"
            className="text-[11px] font-medium uppercase tracking-[0.15em] text-cream/60 hover:text-cream transition-colors"
          >
            ← Continuar Explorando
          </Link>
        </div>
      </div>

      {/* MODAL EDITORIAL DE FINALIZAÇÃO (INPUTS UNDERLINE-ONLY) */}
      {modalAberto && (
        <div className="fixed inset-0 bg-canvas/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="border border-dashed border-cork-border bg-canvas rounded-card p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <span className="text-[10px] font-medium text-ember tracking-[0.2em] uppercase block text-center mb-2">
              Finalização
            </span>
            <h2 className="text-[24px] font-medium uppercase text-cream text-center mb-2 leading-[0.9]">
              {cliente ? "Confirmação de Dados" : "Dados do Destinatário"}
            </h2>
            <p className="text-center text-[12px] text-cream/50 mb-8 font-normal">
              {cliente
                ? "Confirme as informações vinculadas à sua conta antes do envio."
                : "Informe os dados para preparação da ficha de pedido no atelier."}
            </p>

            {isLoadingDados ? (
              <p className="text-center py-8 text-cream/50 text-[12px] uppercase tracking-wider">
                Resgatando informações salvas...
              </p>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    placeholder="Seu nome"
                    value={dadosCliente.nome}
                    onChange={(e) =>
                      setDadosCliente({ ...dadosCliente, nome: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-2">
                    WhatsApp *
                  </label>
                  <input
                    type="tel"
                    placeholder="DDD + Número (ex: 31988887777)"
                    value={dadosCliente.whatsapp}
                    onChange={(e) =>
                      setDadosCliente({
                        ...dadosCliente,
                        whatsapp: e.target.value,
                      })
                    }
                    className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-2">
                    E-mail (opcional)
                  </label>
                  <input
                    type="email"
                    placeholder="exemplo@email.com"
                    value={dadosCliente.email}
                    onChange={(e) =>
                      setDadosCliente({
                        ...dadosCliente,
                        email: e.target.value,
                      })
                    }
                    className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
                  />
                </div>

                {cliente && (
                  <>
                    <div>
                      <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-2">
                        Endereço de Entrega
                      </label>
                      <input
                        type="text"
                        placeholder="Rua, número, complemento"
                        value={dadosCliente.endereco || ""}
                        onChange={(e) =>
                          setDadosCliente({
                            ...dadosCliente,
                            endereco: e.target.value,
                          })
                        }
                        className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-2">
                          Cidade
                        </label>
                        <input
                          type="text"
                          placeholder="Cidade"
                          value={dadosCliente.cidade || ""}
                          onChange={(e) =>
                            setDadosCliente({
                              ...dadosCliente,
                              cidade: e.target.value,
                            })
                          }
                          className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-2">
                          UF
                        </label>
                        <input
                          type="text"
                          placeholder="MG"
                          value={dadosCliente.estado || ""}
                          onChange={(e) =>
                            setDadosCliente({
                              ...dadosCliente,
                              estado: e.target.value,
                            })
                          }
                          className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {erroCheckout && (
              <p role="alert" className="mt-5 text-center text-sm text-ember">
                {erroCheckout}
              </p>
            )}

            <div className="flex gap-4 mt-10">
              <button
                type="button"
                onClick={salvarPedidoEFinalizar}
                disabled={
                  !dadosCliente.nome ||
                  !dadosCliente.whatsapp ||
                  (dadosCliente.email && !isValidEmail(dadosCliente.email)) ||
                  isLoadingDados ||
                  isFinalizando
                }
                className={`flex-1 py-3.5 rounded-pill text-[11px] font-medium uppercase tracking-wider transition-colors ${
                  !dadosCliente.nome ||
                  !dadosCliente.whatsapp ||
                  (dadosCliente.email && !isValidEmail(dadosCliente.email)) ||
                  isLoadingDados ||
                  isFinalizando
                    ? "bg-cork-border/30 text-cream/30 border border-cork-border cursor-not-allowed"
                    : "bg-surface border border-cream text-cream hover:bg-cream hover:text-canvas"
                }`}
              >
                {isFinalizando
                  ? "Conectando..."
                  : isLoadingDados
                    ? "Carregando..."
                    : "Pagar com InfinityPay"}
              </button>
              <button
                type="button"
                onClick={() => setModalAberto(false)}
                disabled={isFinalizando}
                className="px-6 py-3.5 rounded-ghost border border-cork-border text-cream/70 hover:text-cream text-[11px] font-medium uppercase tracking-wider transition-colors"
              >
                Voltar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}