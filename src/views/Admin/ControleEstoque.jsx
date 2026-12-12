import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";

export default function ControleEstoque() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({});
  const [deletando, setDeletando] = useState(null);

  useEffect(() => {
    carregarProdutos();
  }, []);

  const carregarProdutos = async () => {
    try {
      const res = await api.get("/api/produtos");
      setProdutos(res.data);
      setLoading(false);
    } catch (err) {
      alert("Erro ao resgatar lista de produtos.");
      setLoading(false);
    }
  };

  const iniciarEdicao = (produto) => {
    setEditando(produto.id);
    setForm({
      nome: produto.nome,
      preco: produto.preco,
      estoque: produto.estoque,
      categoria: produto.categoria,
      descricao: produto.descricao || "",
      badge: produto.badge || "",
    });
  };

  const salvarEdicao = async (id) => {
    try {
      await api.patch(`/api/produtos/${id}`, form);
      setProdutos((prev) =>
        prev.map((p) => (p.id === editando ? { ...p, ...form } : p)),
      );
      setEditando(null);
    } catch (err) {
      alert("Falha ao salvar modificações.");
    }
  };

  const cancelarEdicao = () => {
    setEditando(null);
    setForm({});
  };

  const confirmarDelete = (id) => {
    setDeletando(id);
  };

  const cancelarDelete = () => {
    setDeletando(null);
  };

  const deletarProduto = async (id) => {
    try {
      await api.delete(`/api/produtos/${id}`);
      setProdutos((prev) => prev.filter((p) => p.id !== id));
      setDeletando(null);
    } catch (err) {
      alert("Falha ao excluir o espécime.");
      setDeletando(null);
    }
  };

  const inputInline =
    "bg-transparent border-b border-cork-border focus:border-cream text-cream text-[13px] py-1 px-1 outline-none rounded-none";

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas text-cream flex items-center justify-center font-display">
        <p className="text-[12px] uppercase tracking-[0.25em] text-cream/60 animate-pulse">
          Consultando registros de estoque...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-cream py-10 px-6 font-display">
      <div className="container mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="flex justify-between items-end mb-10 pb-6 border-b border-dashed border-cork-border">
          <div>
            <span className="text-[10px] font-medium text-ember tracking-[0.2em] uppercase mb-2 block">
              Controle de Lotes
            </span>
            <h1 className="text-heading font-medium leading-[0.9] uppercase text-cream">
              Gestão de Estoque
            </h1>
          </div>
          <Link
            to="/admin/dashboard"
            className="px-5 py-2 rounded-ghost border border-cork-border text-cream/70 hover:text-cream text-[11px] font-medium uppercase tracking-wider transition-colors"
          >
            ← Voltar ao Painel
          </Link>
        </div>

        {/* TABELA DE GESTÃO */}
        <div className="border border-dashed border-cork-border rounded-card bg-surface/20 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-dashed border-cork-border text-[10px] font-medium uppercase tracking-[0.2em] text-cream/50">
                  <th className="py-4 px-6">Espécime</th>
                  <th className="py-4 px-6 text-center">Preço</th>
                  <th className="py-4 px-6 text-center">Unidades</th>
                  <th className="py-4 px-6 text-center">Categoria</th>
                  <th className="py-4 px-6 text-center">Badge / Lote</th>
                  <th className="py-4 px-6 text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dashed divide-cork-border">
                {produtos.map((produto) => (
                  <tr
                    key={produto.id}
                    className="hover:bg-surface/30 transition-colors"
                  >
                    {/* NOME */}
                    <td className="py-4 px-6">
                      {editando === produto.id ? (
                        <input
                          value={form.nome}
                          onChange={(e) =>
                            setForm({ ...form, nome: e.target.value })
                          }
                          className={`${inputInline} w-full`}
                        />
                      ) : (
                        <span className="font-medium text-[13px] uppercase tracking-wide text-cream">
                          {produto.nome}
                        </span>
                      )}
                    </td>

                    {/* PREÇO */}
                    <td className="py-4 px-6 text-center">
                      {editando === produto.id ? (
                        <input
                          type="number"
                          step="0.01"
                          value={form.preco}
                          onChange={(e) =>
                            setForm({ ...form, preco: e.target.value })
                          }
                          className={`${inputInline} w-24 text-center`}
                        />
                      ) : (
                        <span className="text-[13px] font-medium text-cream">
                          R$ {parseFloat(produto.preco).toFixed(2)}
                        </span>
                      )}
                    </td>

                    {/* ESTOQUE */}
                    <td className="py-4 px-6 text-center">
                      {editando === produto.id ? (
                        <input
                          type="number"
                          value={form.estoque}
                          onChange={(e) =>
                            setForm({ ...form, estoque: e.target.value })
                          }
                          className={`${inputInline} w-16 text-center`}
                        />
                      ) : (
                        <span
                          className={`text-[14px] font-medium ${
                            produto.estoque <= 5
                              ? "text-ember font-bold"
                              : "text-cream"
                          }`}
                        >
                          {produto.estoque}
                        </span>
                      )}
                    </td>

                    {/* CATEGORIA */}
                    <td className="py-4 px-6 text-center">
                      {editando === produto.id ? (
                        <select
                          value={form.categoria}
                          onChange={(e) =>
                            setForm({ ...form, categoria: e.target.value })
                          }
                          className={`${inputInline} bg-canvas cursor-pointer`}
                        >
                          <option value="Geleia de Banho">Geleia de Banho</option>
                          <option value="Sabonete">Sabonete</option>
                          <option value="Kit Presente">Kit Presente</option>
                          <option value="Edição Especial">Edição Especial</option>
                        </select>
                      ) : (
                        <span className="px-3 py-1 border border-cork-border text-[10px] font-legal uppercase tracking-wider text-cream/70">
                          {produto.categoria}
                        </span>
                      )}
                    </td>

                    {/* BADGE */}
                    <td className="py-4 px-6 text-center">
                      {editando === produto.id ? (
                        <input
                          value={form.badge}
                          onChange={(e) =>
                            setForm({ ...form, badge: e.target.value })
                          }
                          placeholder="LOTE"
                          className={`${inputInline} w-28 text-center`}
                        />
                      ) : (
                        <span className="text-[10px] font-legal uppercase tracking-wider text-cream/40">
                          {produto.badge || "—"}
                        </span>
                      )}
                    </td>

                    {/* AÇÕES */}
                    <td className="py-4 px-6 text-center">
                      {editando === produto.id ? (
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => salvarEdicao(produto.id)}
                            className="px-4 py-1.5 rounded-pill bg-surface border border-cream text-cream text-[10px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
                          >
                            Salvar
                          </button>
                          <button
                            onClick={cancelarEdicao}
                            className="px-4 py-1.5 rounded-ghost border border-cork-border text-cream/60 hover:text-cream text-[10px] font-medium uppercase tracking-wider transition-colors"
                          >
                            Cancelar
                          </button>
                        </div>
                      ) : deletando === produto.id ? (
                        <div className="flex gap-2 justify-center items-center">
                          <span className="text-[10px] font-medium uppercase text-ember">
                            Excluir?
                          </span>
                          <button
                            onClick={() => deletarProduto(produto.id)}
                            className="px-3 py-1 rounded-pill bg-ember text-canvas text-[9px] font-medium uppercase tracking-wider"
                          >
                            Sim
                          </button>
                          <button
                            onClick={cancelarDelete}
                            className="px-3 py-1 rounded-ghost border border-cork-border text-cream/60 text-[9px] font-medium uppercase tracking-wider"
                          >
                            Não
                          </button>
                        </div>
                      ) : (
                        <div className="flex gap-3 justify-center items-center">
                          <button
                            onClick={() => iniciarEdicao(produto)}
                            title="Editar"
                            className="text-[11px] font-medium uppercase tracking-wider text-cream/60 hover:text-cream px-2 py-1"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => confirmarDelete(produto.id)}
                            title="Excluir"
                            className="text-[11px] font-medium uppercase tracking-wider text-cream/40 hover:text-ember px-2 py-1"
                          >
                            Excluir
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}