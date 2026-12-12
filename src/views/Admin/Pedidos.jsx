import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";

const STATUS_CONFIG = {
  pendente: {
    label: "PENDENTE",
    badge: "border-cork-border text-cream/60",
  },
  pago: {
    label: "PAGO",
    badge: "border-cream text-cream",
  },
  enviado: {
    label: "ENVIADO",
    badge: "border-ember text-ember",
  },
  entregue: {
    label: "ENTREGUE",
    badge: "border-cream text-cream",
  },
  concluido: {
    label: "CONCLUÍDO",
    badge: "border-cork-border text-cream/40",
  },
};

export default function Pedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({});
  const [confirmando, setConfirmando] = useState(null);

  useEffect(() => {
    carregarPedidos();
  }, []);

  const carregarPedidos = async () => {
    try {
      const res = await api.get("/api/admin/pedidos");
      setPedidos(res.data);
    } catch (err) {
      alert("Erro ao carregar lista de pedidos.");
    } finally {
      setLoading(false);
    }
  };

  const iniciarEdicao = (pedido) => {
    setEditando(pedido.id);
    setForm({
      cliente_nome: pedido.cliente_nome,
      cliente_whatsapp: pedido.cliente_whatsapp,
      itens: JSON.stringify(pedido.itens || [], null, 2),
      valor_total: pedido.valor_total,
      status: pedido.status || "pendente",
    });
  };

  const salvarEdicao = async (id) => {
    try {
      const itensArray = JSON.parse(form.itens || "[]");
      await api.patch(`/api/pedidos/${id}`, {
        cliente_nome: form.cliente_nome,
        cliente_whatsapp: form.cliente_whatsapp,
        itens: itensArray,
        valor_total: parseFloat(form.valor_total),
        status: form.status,
      });
      carregarPedidos();
      setEditando(null);
    } catch (err) {
      alert("Falha ao salvar edição do pedido.");
    }
  };

  const atualizarStatus = async (id, status) => {
    try {
      await api.patch(`/api/pedidos/${id}`, { status });
      setConfirmando(null);
      carregarPedidos();
    } catch (err) {
      alert("Falha ao atualizar status.");
    }
  };

  const abrirWhatsApp = (whatsapp) => {
    const numero = whatsapp.replace(/\D/g, "");
    window.open(`https://wa.me/55${numero}`, "_blank");
  };

  const parseItens = (itens) => {
    if (!itens) return [];
    if (Array.isArray(itens)) return itens;
    try {
      return JSON.parse(itens);
    } catch {
      return [];
    }
  };

  const inputClass =
    "w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[13px] py-1.5 outline-none rounded-none placeholder:text-cream/20";
  const labelClass =
    "block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-1";

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas text-cream flex items-center justify-center font-display">
        <p className="text-[12px] uppercase tracking-[0.25em] text-cream/60 animate-pulse">
          Carregando fichas de pedidos...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-cream py-10 px-6 font-display">
      <div className="container mx-auto max-w-5xl">
        {/* HEADER */}
        <div className="flex justify-between items-end mb-10 pb-6 border-b border-dashed border-cork-border">
          <div>
            <span className="text-[10px] font-medium text-ember tracking-[0.2em] uppercase mb-2 block">
              Controle de Envios
            </span>
            <h1 className="text-heading font-medium leading-[0.9] uppercase text-cream">
              Fichas de Pedidos ({pedidos.length})
            </h1>
          </div>
          <Link
            to="/admin/dashboard"
            className="px-5 py-2 rounded-ghost border border-cork-border text-cream/70 hover:text-cream text-[11px] font-medium uppercase tracking-wider transition-colors"
          >
            ← Voltar ao Painel
          </Link>
        </div>

        {/* LISTAGEM DOS PEDIDOS */}
        <div className="space-y-6">
          {pedidos.length === 0 && (
            <div className="border border-dashed border-cork-border rounded-card bg-surface/10 p-16 text-center">
              <p className="text-[13px] font-medium uppercase tracking-wider text-cream/40">
                Nenhum pedido localizado no sistema.
              </p>
            </div>
          )}

          {pedidos.map((pedido) => {
            const itens = parseItens(pedido.itens);
            const isConcluido = pedido.status === "concluido";
            const statusCfg =
              STATUS_CONFIG[pedido.status] || STATUS_CONFIG.pendente;

            return (
              <div
                key={pedido.id}
                className={`border border-dashed border-cork-border rounded-card bg-surface/20 overflow-hidden ${
                  isConcluido ? "opacity-60" : ""
                }`}
              >
                <div className="p-8">
                  {/* CABEÇALHO DO PEDIDO */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6 pb-6 border-b border-dashed border-cork-border">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h2 className="text-[20px] font-medium uppercase tracking-wide text-cream">
                          Pedido #{pedido.id}
                        </h2>
                        <span
                          className={`px-3 py-0.5 border text-[9px] font-medium uppercase tracking-wider ${statusCfg.badge}`}
                        >
                          {statusCfg.label}
                        </span>
                      </div>
                      <p className="text-[10px] font-legal uppercase text-cream/40">
                        {new Date(pedido.criado_em).toLocaleString("pt-BR")}
                      </p>
                    </div>
                    <p className="text-[28px] font-medium leading-none text-cream">
                      R$ {parseFloat(pedido.valor_total).toFixed(2)}
                    </p>
                  </div>

                  {/* FORMULÁRIO DE EDIÇÃO */}
                  {editando === pedido.id ? (
                    <div className="space-y-4 bg-canvas/60 rounded-card p-6 border border-dashed border-cork-border mb-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>Nome do Cliente</label>
                          <input
                            value={form.cliente_nome}
                            onChange={(e) =>
                              setForm({ ...form, cliente_nome: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>WhatsApp</label>
                          <input
                            value={form.cliente_whatsapp}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                cliente_whatsapp: e.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Valor Total (R$)</label>
                          <input
                            type="number"
                            step="0.01"
                            value={form.valor_total}
                            onChange={(e) =>
                              setForm({ ...form, valor_total: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Status</label>
                          <select
                            value={form.status}
                            onChange={(e) =>
                              setForm({ ...form, status: e.target.value })
                            }
                            className={`${inputClass} bg-canvas cursor-pointer`}
                          >
                            <option value="pendente">Pendente</option>
                            <option value="pago">Pago</option>
                            <option value="enviado">Enviado</option>
                            <option value="entregue">Entregue</option>
                            <option value="concluido">Concluído</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className={labelClass}>Itens (JSON)</label>
                        <textarea
                          value={form.itens}
                          onChange={(e) =>
                            setForm({ ...form, itens: e.target.value })
                          }
                          rows="5"
                          className={`${inputClass} font-mono text-[11px] resize-none`}
                        />
                      </div>
                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={() => salvarEdicao(pedido.id)}
                          className="px-6 py-2 rounded-pill bg-surface border border-cream text-cream text-[10px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
                        >
                          Salvar Alterações
                        </button>
                        <button
                          onClick={() => setEditando(null)}
                          className="px-6 py-2 rounded-ghost border border-cork-border text-cream/60 text-[10px] font-medium uppercase tracking-wider hover:text-cream transition-colors"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* DESTINATÁRIO E LOGÍSTICA */}
                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div className="border border-cork-border rounded-card p-5 bg-canvas">
                          <p className="text-[10px] font-medium uppercase tracking-widest text-cream/50 mb-2">
                            Destinatário
                          </p>
                          <p className="font-medium text-[14px] uppercase text-cream">
                            {pedido.cliente_nome}
                          </p>
                          <p className="text-[11px] text-cream/40 mb-4 font-normal">
                            {pedido.cliente_email || "E-mail não informado"}
                          </p>
                          <button
                            onClick={() =>
                              abrirWhatsApp(pedido.cliente_whatsapp)
                            }
                            className="px-4 py-2 rounded-ghost border border-cream/50 text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors flex items-center gap-2"
                          >
                            WhatsApp: {pedido.cliente_whatsapp} →
                          </button>
                        </div>

                        <div className="border border-cork-border rounded-card p-5 bg-canvas">
                          <p className="text-[10px] font-medium uppercase tracking-widest text-cream/50 mb-2">
                            Endereço de Entrega
                          </p>
                          <p className="text-[12px] text-cream/70 leading-relaxed font-normal">
                            {pedido.endereco || "Acordado via WhatsApp"}
                            <br />
                            {pedido.cidade || "Cidade não informada"} —{" "}
                            {pedido.estado || "NA"}
                            <br />
                            CEP: {pedido.cep || "Não informado"}
                          </p>
                        </div>
                      </div>

                      {/* ITENS DO PEDIDO */}
                      <div className="border border-dashed border-cork-border rounded-card p-5 mb-6 bg-canvas">
                        <p className="text-[10px] font-medium uppercase tracking-widest text-cream/50 mb-3">
                          Composição do Lote
                        </p>
                        <div className="space-y-2">
                          {itens.map((item, i) => (
                            <div
                              key={i}
                              className="flex justify-between items-center py-1.5 border-b border-dashed border-cork-border last:border-b-0 text-[12px]"
                            >
                              <span className="text-cream/80 uppercase font-medium">
                                {item.quantidade}× {item.nome}
                              </span>
                              <span className="font-medium text-cream">
                                R$ {(item.preco * item.quantidade).toFixed(2)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CONTROLE DE FLUXO */}
                      {isConcluido ? (
                        <div className="text-[11px] font-legal uppercase text-cream/40 py-2">
                          Pedido finalizado e arquivado
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-3 items-center">
                          {pedido.status === "pendente" && (
                            <button
                              onClick={() => atualizarStatus(pedido.id, "pago")}
                              className="px-5 py-2.5 rounded-ghost border border-cream text-cream text-[10px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
                            >
                              Registrar Pagamento
                            </button>
                          )}
                          {pedido.status === "pago" && (
                            <button
                              onClick={() =>
                                atualizarStatus(pedido.id, "enviado")
                              }
                              className="px-5 py-2.5 rounded-ghost border border-ember text-ember text-[10px] font-medium uppercase tracking-wider hover:bg-ember hover:text-canvas transition-colors"
                            >
                              Despachar Pedido
                            </button>
                          )}
                          {pedido.status === "enviado" && (
                            <button
                              onClick={() =>
                                atualizarStatus(pedido.id, "entregue")
                              }
                              className="px-5 py-2.5 rounded-ghost border border-cream text-cream text-[10px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
                            >
                              Confirmar Entrega
                            </button>
                          )}

                          {confirmando === pedido.id ? (
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-medium uppercase text-ember">
                                Concluir?
                              </span>
                              <button
                                onClick={() =>
                                  atualizarStatus(pedido.id, "concluido")
                                }
                                className="px-4 py-1.5 rounded-pill bg-surface border border-cream text-cream text-[9px] font-medium uppercase"
                              >
                                Sim
                              </button>
                              <button
                                onClick={() => setConfirmando(null)}
                                className="px-4 py-1.5 rounded-ghost border border-cork-border text-cream/60 text-[9px] font-medium uppercase"
                              >
                                Não
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmando(pedido.id)}
                              className="px-5 py-2.5 rounded-ghost border border-cork-border text-cream/50 text-[10px] font-medium uppercase tracking-wider hover:text-cream hover:border-cream transition-colors"
                            >
                              Concluir Arquivo
                            </button>
                          )}

                          <button
                            onClick={() => iniciarEdicao(pedido)}
                            className="ml-auto text-[11px] font-medium uppercase tracking-wider text-cream/50 hover:text-cream px-2 py-1"
                          >
                            Editar Ficha
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}