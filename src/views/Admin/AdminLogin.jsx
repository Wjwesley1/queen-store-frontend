import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function AdminLogin() {
  const { cliente, login, loading: authLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  if (!authLoading && cliente?.is_admin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    setErro("");
    setSubmitting(true);

    try {
      const res = await api.post("/api/auth/login", { email, senha });
      const data = res.data;

      if (!data.cliente?.is_admin) {
        setErro("Esta conta não possui permissão de administrador.");
        setSubmitting(false);
        return;
      }

      login(data.token, data.cliente);
      navigate("/admin/dashboard");
    } catch (err) {
      setErro(
        err.response?.data?.erro || "E-mail ou senha incorretos."
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-cream flex items-center justify-center py-16 px-6 font-display">
      <div className="max-w-sm w-full border border-dashed border-cork-border rounded-card bg-surface/20 p-8 sm:p-10 text-center">
        <span className="text-[10px] font-medium text-ember tracking-[0.25em] uppercase mb-3 block">
          Acesso Restrito
        </span>
        <h1 className="text-[28px] font-medium uppercase leading-[0.9] text-cream mb-3">
          Queen Admin
        </h1>
        <p className="text-[12px] text-cream/50 font-normal mb-8">
          Entre com sua conta de administrador para gerenciar o atelier.
        </p>

        {erro && (
          <div className="mb-6 border border-ember/50 bg-canvas text-ember text-[11px] font-legal uppercase tracking-wider py-2 px-3 rounded-card">
            {erro}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-2 text-left">
              E-mail
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErro("");
              }}
              placeholder="admin@queenstore.store"
              className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-2 text-left">
              Senha
            </label>
            <input
              type="password"
              value={senha}
              onChange={(e) => {
                setSenha(e.target.value);
                setErro("");
              }}
              placeholder="••••••••"
              className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[16px] py-2 text-center outline-none rounded-none placeholder:text-cream/20 tracking-widest"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 rounded-pill bg-surface border border-cream text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors disabled:opacity-40"
          >
            {submitting ? "Verificando..." : "Acessar Painel"}
          </button>
        </form>
      </div>
    </div>
  );
}
