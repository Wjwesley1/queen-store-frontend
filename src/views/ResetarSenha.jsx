import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function ResetarSenha() {
  const location = useLocation();
  const navigate = useNavigate();
  const token = new URLSearchParams(location.search).get("token");
  const [senha, setSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!token) {
      setError("Link inválido ou expirado. Solicite uma nova redefinição.");
      return;
    }
    if (senha !== confirmacao) {
      setError("As senhas informadas não coincidem.");
      return;
    }
    if (senha.length < 6) {
      setError("A senha deve conter no mínimo 6 caracteres.");
      return;
    }

    setLoading(true);
    try {
      await api.post("/api/auth/redefinir-senha", { token, senha });
      navigate("/login", {
        replace: true,
        state: { mensagem: "Senha redefinida. Entre com sua nova senha." },
      });
    } catch (requestError) {
      setError(
        requestError.response?.data?.erro ||
          "Não foi possível redefinir a senha. Solicite um novo link.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-cream flex items-center justify-center py-16 px-6 font-display">
      <div className="max-w-md w-full border border-dashed border-cork-border rounded-card bg-surface/20 p-8 sm:p-10 space-y-8">
        <div className="text-center">
          <span className="text-[10px] font-medium text-ember tracking-[0.2em] uppercase mb-2 block">
            Acesso ao Atelier
          </span>
          <h1 className="text-[28px] font-medium uppercase leading-[0.9] text-cream">
            Nova Senha
          </h1>
          <p className="mt-3 text-[12px] text-cream/50 font-normal">
            Escolha uma nova senha para acessar sua conta.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div
              className="border border-ember/40 bg-canvas text-ember px-4 py-3 rounded-card text-[12px] font-legal uppercase tracking-wider"
              role="alert"
            >
              {error}
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-1">
                Nova senha
              </label>
              <input
                type="password"
                autoComplete="new-password"
                required
                minLength={6}
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-1">
                Confirmar nova senha
              </label>
              <input
                type="password"
                autoComplete="new-password"
                required
                minLength={6}
                value={confirmacao}
                onChange={(event) => setConfirmacao(event.target.value)}
                className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-pill bg-surface border border-cream text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors disabled:opacity-40"
          >
            {loading ? "Processando..." : "Redefinir senha"}
          </button>
        </form>

        <div className="text-center">
          <Link
            to="/login"
            className="font-medium text-cream uppercase underline hover:text-ember transition-colors text-[11px]"
          >
            Voltar para login
          </Link>
        </div>
      </div>
    </div>
  );
}
