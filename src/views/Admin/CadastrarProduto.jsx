import React, { useState } from "react";
import api from "../../services/api";
import { useNavigate, Link } from "react-router-dom";

const inputClass =
  "w-full bg-transparent border-b border-cork-border focus:border-cream text-cream text-[14px] py-2 outline-none rounded-none placeholder:text-cream/20 transition-colors";
const labelClass =
  "block text-[10px] font-medium uppercase tracking-widest text-cream/60 mb-2";

export default function CadastrarProduto() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nome: "",
    preco: "",
    estoque: "",
    categoria: "Geleia de Banho",
    descricao: "",
    ingredientes: "",
    frase_promocional: "",
    badge: "",
    video_url: "",
  });

  const [imagensFiles, setImagensFiles] = useState([]);
  const [imagensPreview, setImagensPreview] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImagensChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 4) {
      alert("Limite máximo de 4 fotografias por produto.");
      return;
    }
    setImagensFiles(files);
    setImagensPreview(files.map((file) => URL.createObjectURL(file)));
  };

  const removerImagem = (index) => {
    const novosFiles = imagensFiles.filter((_, i) => i !== index);
    const novosPreviews = imagensPreview.filter((_, i) => i !== index);
    setImagensFiles(novosFiles);
    setImagensPreview(novosPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (imagensFiles.length === 0) {
      setStatus("Selecione pelo menos 1 imagem!");
      return;
    }

    setLoading(true);
    setStatus("Enviando produto e imagens...");

    const formData = new FormData();
    Object.keys(form).forEach((key) => formData.append(key, form[key]));
    imagensFiles.forEach((file) => formData.append("imagens", file));

    try {
      await api.post("/api/produtos", formData);
      setStatus("sucesso");
      setTimeout(() => navigate("/admin/dashboard"), 1500);
    } catch (err) {
      setStatus("erro");
      console.error("Erro completo:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-cream py-10 px-6 font-display">
      <div className="container mx-auto max-w-4xl">
        {/* HEADER */}
        <div className="flex justify-between items-end mb-10 pb-6 border-b border-dashed border-cork-border">
          <div>
            <span className="text-[10px] font-medium text-ember tracking-[0.2em] uppercase mb-2 block">
              Catálogo de Produtos
            </span>
            <h1 className="text-heading font-medium leading-[0.9] uppercase text-cream">
              Cadastrar Espécime
            </h1>
          </div>
          <Link
            to="/admin/dashboard"
            className="px-5 py-2 rounded-ghost border border-cork-border text-cream/70 hover:text-cream text-[11px] font-medium uppercase tracking-wider transition-colors"
          >
            ← Voltar ao Painel
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* BLOCO 1 — ESPECIFICAÇÕES BÁSICAS */}
          <div className="border border-dashed border-cork-border rounded-card bg-surface/20 p-8">
            <h2 className="text-[12px] font-medium uppercase tracking-wider text-cream mb-6 flex items-center gap-3">
              <span className="text-ember font-legal">01 //</span>
              Especificações Básicas
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className={labelClass}>Nome do Produto</label>
                <input
                  type="text"
                  name="nome"
                  value={form.nome}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="Ex: Geleia de Banho Maracujá 200ml"
                />
              </div>

              <div>
                <label className={labelClass}>Preço (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  name="preco"
                  value={form.preco}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="29.90"
                />
              </div>

              <div>
                <label className={labelClass}>Estoque Inicial</label>
                <input
                  type="number"
                  name="estoque"
                  value={form.estoque}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="15"
                />
              </div>

              <div>
                <label className={labelClass}>Categoria</label>
                <select
                  name="categoria"
                  value={form.categoria}
                  onChange={handleChange}
                  className={`${inputClass} bg-canvas cursor-pointer`}
                >
                  <option value="Geleia de Banho">Geleia de Banho</option>
                  <option value="Sabonete">Sabonete</option>
                  <option value="Kit Presente">Kit Presente</option>
                  <option value="Edição Especial">Edição Especial</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Badge de Lote{" "}
                  <span className="text-cream/30 normal-case font-normal">
                    (opcional)
                  </span>
                </label>
                <input
                  type="text"
                  name="badge"
                  value={form.badge}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="EDIÇÃO LIMITADA // LOTE 01"
                />
              </div>
            </div>
          </div>

          {/* BLOCO 2 — DESCRIÇÃO E DETALHES */}
          <div className="border border-dashed border-cork-border rounded-card bg-surface/20 p-8">
            <h2 className="text-[12px] font-medium uppercase tracking-wider text-cream mb-6 flex items-center gap-3">
              <span className="text-ember font-legal">02 //</span>
              Descrição e Formulação
            </h2>

            <div className="space-y-6">
              <div>
                <label className={labelClass}>Descrição Editorial</label>
                <textarea
                  name="descricao"
                  value={form.descricao}
                  onChange={handleChange}
                  rows="4"
                  className={`${inputClass} resize-none`}
                  placeholder="Texto descritivo em tom sofisticado e calmo..."
                />
              </div>

              <div>
                <label className={labelClass}>Ingredientes Botânicos</label>
                <input
                  type="text"
                  name="ingredientes"
                  value={form.ingredientes}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Óleo de semente de uva, extrato glicólico de mel, base vegetal..."
                />
              </div>

              <div>
                <label className={labelClass}>Frase de Destaque</label>
                <input
                  type="text"
                  name="frase_promocional"
                  value={form.frase_promocional}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Um ritual restaurador com notas cítricas e botânicas..."
                />
              </div>

              <div>
                <label className={labelClass}>
                  Link de Vídeo Embed{" "}
                  <span className="text-cream/30 normal-case font-normal">
                    (opcional)
                  </span>
                </label>
                <input
                  type="url"
                  name="video_url"
                  value={form.video_url}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="https://www.youtube.com/embed/..."
                />
              </div>
            </div>
          </div>

          {/* BLOCO 3 — FOTOGRAFIAS */}
          <div className="border border-dashed border-cork-border rounded-card bg-surface/20 p-8">
            <h2 className="text-[12px] font-medium uppercase tracking-wider text-cream mb-6 flex items-center gap-3">
              <span className="text-ember font-legal">03 //</span>
              Acervo Fotográfico
              <span className="text-[10px] text-cream/40 font-legal normal-case">
                (máx. 4 fotografias)
              </span>
            </h2>

            {/* DROPZONE */}
            <label className="flex flex-col items-center justify-center w-full h-36 border border-dashed border-cork-border rounded-card cursor-pointer hover:border-cream/50 bg-canvas transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7 text-cream/40 mb-2"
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
              <p className="text-[11px] font-medium uppercase tracking-wider text-cream/60">
                Selecionar Fotografias do Espécime
              </p>
              <p className="text-[10px] font-legal uppercase text-cream/30 mt-1">
                {imagensFiles.length}/4 arquivos carregados
              </p>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImagensChange}
                className="hidden"
              />
            </label>

            {/* PREVIEWS */}
            {imagensPreview.length > 0 && (
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {imagensPreview.map((preview, index) => (
                  <div
                    key={index}
                    className="relative group border border-cork-border rounded-card overflow-hidden bg-canvas aspect-square"
                  >
                    <img
                      src={preview}
                      alt={`Espécime ${index + 1}`}
                      className="w-full h-full object-cover filter contrast-105"
                    />
                    <button
                      type="button"
                      onClick={() => removerImagem(index)}
                      className="absolute top-2 right-2 bg-canvas/80 text-ember border border-cork-border w-6 h-6 rounded-full flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ✕
                    </button>
                    {index === 0 && (
                      <span className="absolute bottom-2 left-2 bg-canvas/90 border border-cork-border text-cream text-[9px] font-legal uppercase px-2 py-0.5">
                        Dobra Principal
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* FINALIZAÇÃO */}
          <div className="flex flex-col items-center gap-4 pt-4 pb-12">
            <button
              type="submit"
              disabled={loading}
              className="px-12 py-4 rounded-pill bg-surface border border-cream text-cream text-[12px] font-medium uppercase tracking-wider hover:bg-cream hover:text-canvas transition-colors disabled:opacity-40"
            >
              {loading ? "Registrando Espécime..." : "Cadastrar no Acervo"}
            </button>

            {status === "sucesso" && (
              <div className="border border-cream/50 bg-surface/30 text-cream px-6 py-3 rounded-card text-[11px] font-legal uppercase tracking-wider">
                Espécime cadastrado com sucesso. Retornando ao painel...
              </div>
            )}

            {status === "erro" && (
              <div className="border border-ember/50 bg-canvas text-ember px-6 py-3 rounded-card text-[11px] font-legal uppercase tracking-wider">
                Falha ao cadastrar o item. Verifique as informações inseridas.
              </div>
            )}

            {status && status !== "sucesso" && status !== "erro" && (
              <p className="text-cream/50 text-[11px] font-legal uppercase tracking-wider">
                {status}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}