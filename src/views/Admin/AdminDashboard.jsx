import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function AdminDashboard() {
  const [pedidosPendentes, setPedidosPendentes] = useState(0);
  const [estoqueBaixo, setEstoqueBaixo] = useState(0);
  const [faturamentoHoje, setFaturamentoHoje] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("admin-logado");
    navigate("/admin");
  };

  useEffect(() => {
    const carregarAlertas = async () => {
      try {
        const [res1, res2, res3] = await Promise.all([
          api.get("/api/admin/pedidos-pendentes"),
          api.get("/api/admin/estoque-baixo"),
          api.get("/api/admin/faturamento-hoje"),
        ]);
        setPedidosPendentes(res1.data.total);
        setEstoqueBaixo(res2.data.total);
        setFaturamentoHoje(res3.data.total);
      } catch (err) {
        console.error("Erro ao carregar alertas:", err);
      } finally {
        setCarregando(false);
      }
    };

    carregarAlertas();
    const interval = setInterval(carregarAlertas, 30000);
    return () => clearInterval(interval);
  }, []);

  const StatCard = ({
    value,
    label,
    sublabel,
    to,
    linkLabel,
    accentBorder,
    pulse,
  }) => (
    <div
      className={`border border-dashed ${accentBorder || "border-cork-border"} rounded-card bg-surface/20 p-8 flex flex-col justify-between transition-colors`}
    >
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cream/50 mb-3">
          {label}
        </p>
        <p
          className={`text-[44px] font-medium leading-none text-cream mb-2 ${
            pulse ? "text-ember" : ""
          }`}
        >
          {carregando ? "—" : value}
        </p>
        {sublabel && (
          <p className="text-[11px] font-legal uppercase text-cream/40">
            {sublabel}
          </p>
        )}
      </div>

      {to && (
        <div className="pt-6 mt-6 border-t border-dashed border-cork-border">
          <Link
            to={to}
            className="inline-block w-full py-2.5 rounded-ghost border border-cream/50 text-cream text-[11px] font-medium uppercase tracking-wider text-center hover:bg-cream hover:text-canvas transition-colors"
          >
            {linkLabel}
          </Link>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas text-cream py-10 px-6 font-display">
      {/* HEADER ADMINISTRATIVO */}
      <header className="container mx-auto max-w-5xl mb-12 pb-6 border-b border-dashed border-cork-border flex justify-between items-end">
        <div>
          <span className="text-[10px] font-medium text-ember tracking-[0.25em] uppercase mb-2 block">
            Painel de Controle
          </span>
          <h1 className="text-heading font-medium leading-[0.9] uppercase text-cream">
            Atelier // Admin
          </h1>
        </div>
        <button
          onClick={logout}
          className="px-5 py-2 rounded-ghost border border-cork-border text-cream/60 hover:text-ember hover:border-ember text-[11px] font-medium uppercase tracking-wider transition-colors"
        >
          Encerrar Sessão
        </button>
      </header>

      <div className="container mx-auto max-w-5xl">
        {/* CARDS DE STATUS */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          <StatCard
            label="Pedidos Pendentes"
            value={pedidosPendentes}
            sublabel="Aguardando liberação / despacho"
            to="/admin/pedidos"
            linkLabel="Ver Pedidos"
            accentBorder={pedidosPendentes > 0 ? "border-ember" : "border-cork-border"}
            pulse={pedidosPendentes > 0}
          />
          <StatCard
            label="Estoque Crítico"
            value={estoqueBaixo}
            sublabel="Espécimes com ≤ 5 unidades"
            to="/admin/controle-estoque"
            linkLabel="Ajustar Lotes"
            accentBorder={estoqueBaixo > 0 ? "border-ember/70" : "border-cork-border"}
            pulse={false}
          />
          <StatCard
            label="Faturamento (Hoje)"
            value={`R$ ${Number(faturamentoHoje).toFixed(2)}`}
            sublabel="Pedidos processados hoje"
            accentBorder="border-cork-border"
            pulse={false}
          />
        </div>

        {/* MÓDULOS DE AÇÃO RÁPIDA */}
        <div className="mb-6">
          <p className="text-[10px] font-medium text-cream/40 uppercase tracking-[0.2em]">
            Módulos de Gestão
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Link
            to="/admin/pedidos"
            className="border border-dashed border-cork-border rounded-card bg-surface/20 p-8 hover:border-cream/40 transition-colors flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 border border-cork-border rounded-card flex items-center justify-center mb-6 text-cream/70 group-hover:text-cream group-hover:border-cream transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h3 className="text-[14px] font-medium uppercase tracking-wide text-cream mb-2">
                Gerenciar Pedidos
              </h3>
              <p className="text-[12px] text-cream/50 leading-relaxed font-normal">
                Verificar fichas de entrega, código de rastreio e status.
              </p>
            </div>
            <span className="text-[10px] font-medium uppercase tracking-widest text-ember mt-6 block">
              Acessar Módulo →
            </span>
          </Link>

          <Link
            to="/admin/controle-estoque"
            className="border border-dashed border-cork-border rounded-card bg-surface/20 p-8 hover:border-cream/40 transition-colors flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 border border-cork-border rounded-card flex items-center justify-center mb-6 text-cream/70 group-hover:text-cream group-hover:border-cream transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
              </div>
              <h3 className="text-[14px] font-medium uppercase tracking-wide text-cream mb-2">
                Controle de Estoque
              </h3>
              <p className="text-[12px] text-cream/50 leading-relaxed font-normal">
                Ajuste manual de unidades, variantes e precificação.
              </p>
            </div>
            <span className="text-[10px] font-medium uppercase tracking-widest text-ember mt-6 block">
              Acessar Módulo →
            </span>
          </Link>

          <Link
            to="/admin/cadastrar-produto"
            className="border border-dashed border-cork-border rounded-card bg-surface/20 p-8 hover:border-cream/40 transition-colors flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 border border-cork-border rounded-card flex items-center justify-center mb-6 text-cream/70 group-hover:text-cream group-hover:border-cream transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </div>
              <h3 className="text-[14px] font-medium uppercase tracking-wide text-cream mb-2">
                Cadastrar Produto
              </h3>
              <p className="text-[12px] text-cream/50 leading-relaxed font-normal">
                Registro de novos sabonetes, geleias, formulações e fotos.
              </p>
            </div>
            <span className="text-[10px] font-medium uppercase tracking-widest text-ember mt-6 block">
              Acessar Módulo →
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}