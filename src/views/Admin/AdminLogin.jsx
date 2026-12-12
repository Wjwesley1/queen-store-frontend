import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (senha === "queen2025") {
      localStorage.setItem("admin-logado", "true");
      navigate("/admin/dashboard");
    } else {
      setErro(true);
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
          Informe a chave de segurança para gerenciar o atelier.
        </p>

        {erro && (
          <div className="mb-6 border border-ember/50 bg-canvas text-ember text-[11px] font-legal uppercase tracking-wider py-2 px-3 rounded-card">
            Chave de acesso incorreta
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-2 text-left">
              Chave de Acesso
            </label>
            <input
              type="password"
              value={senha}
              onChange={(e) => {
                setSenha(e.target.value);
                setErro(false);
              }}
              placeholder="••••••••"
              className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[16px] py-2 text-center outline-none rounded-none placeholder:text-cream/20 tracking-widest"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-pill bg-surface border border-cream text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors"
          >
            Acessar Painel
          </button>
        </form>
      </div>
    </div>
  );
}