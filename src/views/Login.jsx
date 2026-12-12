import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { GoogleLogin } from "@react-oauth/google";

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    senha_confirm: "",
  });
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location.state?.mensagem) {
      setSuccessMessage(location.state.mensagem);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  const handleRequestPasswordReset = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      const response = await api.post("/api/auth/recuperar-senha", {
        email: form.email,
      });
      setSuccessMessage(response.data.mensagem);
    } catch (err) {
      setError(
        err.response?.data?.erro ||
          "Não foi possível solicitar a redefinição. Tente novamente.",
      );
    } finally {
      setLoading(false);
    }
  };

  const voltarParaLogin = () => {
    setIsForgotPassword(false);
    setError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let res;
      if (isRegister) {
        if (form.senha !== form.senha_confirm)
          throw new Error("As senhas informadas não coincidem.");
        res = await api.post("/api/auth/register", {
          nome: form.nome,
          email: form.email,
          senha: form.senha,
        });
      } else {
        res = await api.post("/api/auth/login", {
          email: form.email,
          senha: form.senha,
        });
      }

      const data = res.data;
      login(data.token, data.cliente);

      if (data.cliente?.is_admin) {
        navigate('/admin/dashboard');
      } else {
        navigate('/minha-conta');
      }
    } catch (err) {
      setError(
        err.response?.data?.erro ||
          err.message ||
          "Falha na autenticação. Tente novamente.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await api.post("/api/auth/google", {
        token: credentialResponse.credential,
      });
      const data = res.data;
      login(data.token, data.cliente);

      if (data.cliente?.is_admin) {
        navigate('/admin/dashboard');
      } else {
        navigate('/minha-conta');
      }
    } catch (err) {
      setError("Falha na autenticação via Google.");
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-cream flex items-center justify-center py-16 px-6 font-display">
      <div className="max-w-md w-full border border-dashed border-cork-border rounded-card bg-surface/20 p-8 sm:p-10 space-y-8">
        <div className="text-center">
          <span className="text-[10px] font-medium text-ember tracking-[0.2em] uppercase mb-2 block">
            Acesso ao Atelier
          </span>
          <h2 className="text-[28px] font-medium uppercase leading-[0.9] text-cream">
            {isForgotPassword
              ? "Recuperar Senha"
              : isRegister
                ? "Criar Cadastro"
                : "Acessar Conta"}
          </h2>
          <p className="mt-3 text-[12px] text-cream/50 font-normal">
            {isForgotPassword ? (
              "Informe seu email para receber um link seguro de redefinição."
            ) : isRegister ? (
              <>
                Já possui registro?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setIsRegister(false);
                    setError("");
                  }}
                  className="font-medium text-cream uppercase underline hover:text-ember transition-colors"
                >
                  Entrar
                </button>
              </>
            ) : (
              <>
                Ainda não tem conta?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setIsRegister(true);
                    setError("");
                  }}
                  className="font-medium text-cream uppercase underline hover:text-ember transition-colors"
                >
                  Cadastre-se
                </button>
              </>
            )}
          </p>
        </div>

        {!isForgotPassword && (
          <>
            {/* GOOGLE ACCESS */}
            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError("Falha na autenticação via Google.")}
                useOneTap
                theme="filled_black"
                shape="pill"
              />
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dashed border-cork-border" />
              </div>
              <div className="relative flex justify-center text-[10px] font-legal uppercase">
                <span className="bg-canvas px-3 text-cream/40">ou via e-mail</span>
              </div>
            </div>
          </>
        )}

        {/* FORMULÁRIO */}
        <form
          className="space-y-6"
          onSubmit={
            isForgotPassword ? handleRequestPasswordReset : handleSubmit
          }
        >
          {error && (
            <div
              className="border border-ember/40 bg-canvas text-ember px-4 py-3 rounded-card text-[12px] font-legal uppercase tracking-wider"
              role="alert"
            >
              {error}
            </div>
          )}

          {successMessage && (
            <div
              className="border border-cork-border bg-canvas text-cream px-4 py-3 rounded-card text-[12px] font-legal"
              role="status"
            >
              {successMessage}
            </div>
          )}

          <div className="space-y-5">
            {!isForgotPassword && isRegister && (
              <div>
                <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-1">
                  Nome Completo
                </label>
                <input
                  type="text"
                  placeholder="Seu nome"
                  required
                  value={form.nome}
                  onChange={(e) => setForm({ ...form, nome: e.target.value })}
                  className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
                />
              </div>
            )}

            <div>
              <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-1">
                E-mail
              </label>
              <input
                type="email"
                placeholder="seuemail@exemplo.com"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
              />
            </div>

            {!isForgotPassword && (
              <>
                <div>
                  <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-1">
                    Senha
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    required
                    value={form.senha}
                    onChange={(e) => setForm({ ...form, senha: e.target.value })}
                    className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
                  />
                </div>

                {isRegister && (
                  <div>
                    <label className="block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-1">
                      Confirmar Senha
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      required
                      value={form.senha_confirm}
                      onChange={(e) =>
                        setForm({ ...form, senha_confirm: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20"
                    />
                  </div>
                )}
              </>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-pill bg-surface border border-cream text-cream text-[11px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors disabled:opacity-40"
          >
            {loading
              ? "Processando..."
              : isForgotPassword
                ? "Enviar link de redefinição"
                : isRegister
                  ? "Finalizar Cadastro"
                  : "Acessar Atelier"}
          </button>
        </form>

        {isForgotPassword ? (
          <div className="text-center">
            <button
              type="button"
              onClick={voltarParaLogin}
              className="font-medium text-cream uppercase underline hover:text-ember transition-colors text-[11px]"
            >
              Voltar para login
            </button>
          </div>
        ) : (
          !isRegister && (
            <div className="text-right -mt-5">
              <button
                type="button"
                onClick={() => {
                  setIsForgotPassword(true);
                  setError("");
                  setSuccessMessage("");
                }}
                className="text-[10px] font-medium uppercase tracking-widest text-cream/60 hover:text-ember transition-colors"
              >
                Esqueceu sua senha?
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
}