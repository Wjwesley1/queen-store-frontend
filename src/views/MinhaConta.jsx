import React, { useEffect, useState } from "react";
import axios from "axios";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Navigate, Link } from "react-router-dom";

const STATUS_CONFIG = {
  pendente: { label: "PENDENTE", border: "border-cork-border text-cream/60" },
  pago: { label: "PAGO", border: "border-cream text-cream" },
  enviado: { label: "ENVIADO", border: "border-ember text-ember" },
  entregue: { label: "ENTREGUE", border: "border-cream text-cream" },
  concluido: { label: "CONCLUÍDO", border: "border-cork-border text-cream/50" },
};

const inputClass =
  "w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20";
const labelClass =
  "block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-1";

export default function MinhaConta() {
  const { cliente, loading } = useAuth();
  const [pedidos, setPedidos] = useState([]);
  const [enderecos, setEnderecos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formEndereco, setFormEndereco] = useState({});
  const [deletandoEnd, setDeletandoEnd] = useState(null);
  const [openEndereco, setOpenEndereco] = useState(false);
  const [openCadastro, setOpenCadastro] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmSenha, setConfirmSenha] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [cepBuscando, setCepBuscando] = useState(false);

  useEffect(() => {
    if (!cliente) return;
    api
      .get("/api/clientes/pedidos")
      .then((res) => setPedidos(res.data))
      .catch(() => {});
  }, [cliente]);

  useEffect(() => {
    if (openEndereco && cliente) {
      api
        .get("/api/cliente/enderecos")
        .then((res) => setEnderecos(res.data || []))
        .catch(() => {});
    }
  }, [openEndereco, cliente]);

  const handleCepChange = async (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 5) value = value.slice(0, 5) + "-" + value.slice(5);
    setFormEndereco((prev) => ({ ...prev, cep: value }));

    if (value.replace("-", "").length === 8) {
      setCepBuscando(true);
      try {
        const res = await axios.get(
          `https://viacep.com.br/ws/${value.replace("-", "")}/json/`,
        );
        if (!res.data.erro) {
          setFormEndereco((prev) => ({
            ...prev,
            endereco: res.data.logradouro || prev.endereco,
            cidade: res.data.localidade || prev.cidade,
            estado: res.data.uf || prev.estado,
          }));
        }
      } catch {
      } finally {
        setCepBuscando(false);
      }
    }
  };

  const salvarEndereco = async () => {
    setSuccessMsg("");
    setErrorMsg("");
    if (formEndereco.cep && !/^\d{5}-\d{3}$/.test(formEndereco.cep)) {
      setErrorMsg("CEP inválido. Formato exigido: 00000-000.");
      return;
    }
    try {
      if (isEditing) {
        await api.patch(
          `/api/cliente/enderecos/${formEndereco.id}`,
          formEndereco,
        );
      } else {
        await api.post("/api/cliente/enderecos", formEndereco);
      }
      setSuccessMsg("Endereço salvo com sucesso.");
      setShowForm(false);
      const res = await api.get("/api/cliente/enderecos");
      setEnderecos(res.data || []);
    } catch (err) {
      setErrorMsg(err.response?.data?.erro || "Erro ao salvar endereço.");
    }
  };

  const excluirEndereco = async (id) => {
    try {
      await api.delete(`/api/cliente/enderecos/${id}`);
      setEnderecos((prev) => prev.filter((e) => e.id !== id));
      setDeletandoEnd(null);
      setSuccessMsg("Endereço removido.");
    } catch {
      setErrorMsg("Não foi possível excluir o endereço.");
    }
  };

  const salvarCadastro = async () => {
    setSuccessMsg("");
    setErrorMsg("");
    if (novaSenha && novaSenha !== confirmSenha) {
      setErrorMsg("As senhas não coincidem.");
      return;
    }
    if (novaSenha && novaSenha.length < 6) {
      setErrorMsg("A senha deve conter no mínimo 6 caracteres.");
      return;
    }
    setSalvando(true);
    try {
      await api.patch("/api/clientes/atualizar", {
        whatsapp: whatsapp || undefined,
        senha: novaSenha || undefined,
        senha_confirm: confirmSenha || undefined,
      });
      setSuccessMsg("Cadastro atualizado com sucesso.");
      setNovaSenha("");
      setConfirmSenha("");
    } catch (err) {
      setErrorMsg(err.response?.data?.erro || "Erro ao atualizar dados.");
    } finally {
      setSalvando(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen bg-canvas text-cream flex items-center justify-center font-display">
        <p className="text-[12px] uppercase tracking-[0.25em] text-cream/60 animate-pulse">
          Carregando registros...
        </p>
      </div>
    );
  if (!cliente) return <Navigate to="/" />;

  return (
    <div className="min-h-screen bg-canvas text-cream py-16 px-6 font-display">
      <div className="container mx-auto max-w-4xl">
        {/* CABEÇALHO */}
        <div className="mb-12 pb-6 border-b border-dashed border-cork-border">
          <span className="text-[10px] font-medium text-ember tracking-[0.2em] uppercase mb-2 block">
            Painel do Cliente
          </span>
          <h1 className="text-heading font-medium leading-[0.9] uppercase text-cream">
            Olá, {cliente.nome}
          </h1>
          <p className="text-[12px] font-legal uppercase text-cream/40 mt-2">
            Identificador: {cliente.email}
          </p>
        </div>

        {/* FEEDBACKS */}
        {successMsg && (
          <div className="border border-cream/40 bg-surface/30 text-cream px-5 py-3 rounded-card text-[12px] font-legal uppercase tracking-wider mb-6">
            {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="border border-ember/40 bg-surface/30 text-ember px-5 py-3 rounded-card text-[12px] font-legal uppercase tracking-wider mb-6">
            {errorMsg}
          </div>
        )}

        <div className="space-y-6">
          {/* ==================== PEDIDOS ==================== */}
          <div className="border border-dashed border-cork-border rounded-card bg-surface/20 overflow-hidden">
            <div className="px-8 py-5 border-b border-dashed border-cork-border">
              <h2 className="text-[13px] font-medium uppercase tracking-wider text-cream">
                Histórico de Pedidos
              </h2>
            </div>

            <div className="p-8">
              {pedidos.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-cream/40 text-[13px] uppercase tracking-wider mb-5">
                    Nenhum pedido localizado no sistema.
                  </p>
                  <Link
                    to="/#produtos"
                    className="inline-block px-6 py-2.5 rounded-ghost border border-cream text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
                  >
                    Explorar Coleção
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {pedidos.map((pedido) => {
                    const cfg =
                      STATUS_CONFIG[pedido.status] || STATUS_CONFIG.pendente;
                    return (
                      <div
                        key={pedido.id}
                        className="border border-cork-border rounded-card p-5 bg-canvas flex flex-col sm:flex-row justify-between sm:items-center gap-4"
                      >
                        <div>
                          <span className="font-medium text-[13px] uppercase text-cream block">
                            Pedido #{pedido.id}
                          </span>
                          <p className="text-[10px] font-legal uppercase text-cream/40 mt-1">
                            {new Date(pedido.criado_em).toLocaleDateString(
                              "pt-BR",
                            )}
                          </p>
                        </div>
                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
                          <span
                            className={`px-3 py-0.5 border text-[9px] font-medium uppercase tracking-wider ${cfg.border}`}
                          >
                            {cfg.label}
                          </span>
                          <p className="text-[15px] font-medium text-cream">
                            R$ {parseFloat(pedido.valor_total).toFixed(2)}
                          </p>
                        </div>
                        {pedido.rastreio && (
                          <a
                            href={`https://www.linkcorreios.com.br/${pedido.rastreio}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] font-medium uppercase tracking-wider text-ember hover:underline"
                          >
                            Rastreamento →
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* ==================== ENDEREÇOS ==================== */}
          <div className="border border-dashed border-cork-border rounded-card bg-surface/20 overflow-hidden">
            <button
              onClick={() => {
                setOpenEndereco(!openEndereco);
                setShowForm(false);
              }}
              className="w-full px-8 py-5 flex justify-between items-center hover:bg-surface/30 transition-colors"
            >
              <h2 className="text-[13px] font-medium uppercase tracking-wider text-cream">
                Endereços de Entrega
              </h2>
              <span className="text-[10px] font-legal uppercase text-cream/50">
                {openEndereco ? "— Fechar" : "+ Expandir"}
              </span>
            </button>

            {openEndereco && (
              <div className="px-8 pb-8 border-t border-dashed border-cork-border pt-6">
                {!showForm && (
                  <button
                    onClick={() => {
                      setFormEndereco({});
                      setIsEditing(false);
                      setShowForm(true);
                    }}
                    className="mb-6 px-6 py-2.5 rounded-ghost border border-cream text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
                  >
                    + Novo Endereço
                  </button>
                )}

                {showForm && (
                  <div className="border border-dashed border-cork-border rounded-card p-6 mb-6 bg-canvas">
                    <h3 className="text-[11px] font-medium uppercase tracking-widest text-ember mb-5">
                      {isEditing ? "Editar Endereço" : "Novo Endereço"}
                    </h3>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="md:col-span-2">
                        <label className={labelClass}>Apelido (ex: Casa)</label>
                        <input
                          type="text"
                          value={formEndereco.apelido || ""}
                          onChange={(e) =>
                            setFormEndereco({
                              ...formEndereco,
                              apelido: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>
                          CEP {cepBuscando && "(consultando...)"}
                        </label>
                        <input
                          type="text"
                          maxLength={9}
                          placeholder="00000-000"
                          value={formEndereco.cep || ""}
                          onChange={handleCepChange}
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Logradouro e Número</label>
                        <input
                          type="text"
                          value={formEndereco.endereco || ""}
                          onChange={(e) =>
                            setFormEndereco({
                              ...formEndereco,
                              endereco: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Cidade</label>
                        <input
                          type="text"
                          value={formEndereco.cidade || ""}
                          onChange={(e) =>
                            setFormEndereco({
                              ...formEndereco,
                              cidade: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={labelClass}>Estado</label>
                        <input
                          type="text"
                          maxLength={2}
                          value={formEndereco.estado || ""}
                          onChange={(e) =>
                            setFormEndereco({
                              ...formEndereco,
                              estado: e.target.value.toUpperCase(),
                            })
                          }
                          className={inputClass}
                          placeholder="MG"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className={labelClass}>Complemento</label>
                        <input
                          type="text"
                          value={formEndereco.complemento || ""}
                          onChange={(e) =>
                            setFormEndereco({
                              ...formEndereco,
                              complemento: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                      <button
                        onClick={salvarEndereco}
                        className="px-6 py-2.5 rounded-pill bg-surface border border-cream text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
                      >
                        Salvar
                      </button>
                      <button
                        onClick={() => setShowForm(false)}
                        className="px-6 py-2.5 rounded-ghost border border-cork-border text-cream/60 text-[11px] font-medium uppercase tracking-wider hover:text-cream transition-colors"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}

                {enderecos.length === 0 && !showForm ? (
                  <p className="text-[12px] uppercase text-cream/40">
                    Nenhum endereço cadastrado.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {enderecos.map((end) => (
                      <div
                        key={end.id}
                        className="p-5 rounded-card border border-cork-border bg-canvas flex justify-between items-start"
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium text-[13px] uppercase text-cream">
                              {end.apelido || "Endereço"}
                            </p>
                            {end.principal && (
                              <span className="text-[9px] border border-cork-border text-ember px-2 py-0.5 uppercase tracking-wider">
                                Principal
                              </span>
                            )}
                          </div>
                          <p className="text-[13px] text-cream/70 font-normal">
                            {end.endereco}
                          </p>
                          <p className="text-[12px] text-cream/50 font-legal">
                            {end.cidade}, {end.estado} — {end.cep}
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setFormEndereco(end);
                              setIsEditing(true);
                              setShowForm(true);
                            }}
                            className="text-[10px] font-medium uppercase tracking-wider text-cream/60 hover:text-cream px-2 py-1"
                          >
                            Editar
                          </button>
                          {deletandoEnd === end.id ? (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => excluirEndereco(end.id)}
                                className="text-[10px] font-medium uppercase text-ember"
                              >
                                Confirmar
                              </button>
                              <button
                                onClick={() => setDeletandoEnd(null)}
                                className="text-[10px] font-medium uppercase text-cream/40"
                              >
                                Cancelar
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeletandoEnd(end.id)}
                              className="text-[10px] font-medium uppercase tracking-wider text-cream/40 hover:text-ember px-2 py-1"
                            >
                              Excluir
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ==================== ALTERAR CADASTRO ==================== */}
          <div className="border border-dashed border-cork-border rounded-card bg-surface/20 overflow-hidden">
            <button
              onClick={() => setOpenCadastro(!openCadastro)}
              className="w-full px-8 py-5 flex justify-between items-center hover:bg-surface/30 transition-colors"
            >
              <h2 className="text-[13px] font-medium uppercase tracking-wider text-cream">
                Dados Cadastrais e Credenciais
              </h2>
              <span className="text-[10px] font-legal uppercase text-cream/50">
                {openCadastro ? "— Fechar" : "+ Expandir"}
              </span>
            </button>

            {openCadastro && (
              <div className="px-8 pb-8 border-t border-dashed border-cork-border pt-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Nome Completo</label>
                    <input
                      type="text"
                      value={cliente.nome}
                      disabled
                      className={`${inputClass} opacity-40 cursor-not-allowed`}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>E-mail</label>
                    <input
                      type="email"
                      value={cliente.email}
                      disabled
                      className={`${inputClass} opacity-40 cursor-not-allowed`}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="(31) 99999-9999"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Nova Senha (opcional)
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={novaSenha}
                      onChange={(e) => setNovaSenha(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Confirmar Nova Senha</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={confirmSenha}
                      onChange={(e) => setConfirmSenha(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    onClick={salvarCadastro}
                    disabled={salvando}
                    className="px-8 py-3.5 rounded-pill bg-surface border border-cream text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors disabled:opacity-40"
                  >
                    {salvando ? "Salvando..." : "Atualizar Cadastro"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}