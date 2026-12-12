import "../index.css";

export const metadata = {
  title: "Queen Store | Se Cuidar é Reinar",
  description: "Cosméticos artesanais de luxo — Sabonetes e Geleias de Banho",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="bg-canvas text-cream antialiased">{children}</body>
    </html>
  );
}
