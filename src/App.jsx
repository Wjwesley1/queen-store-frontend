import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { SpeedInsights } from "@vercel/speed-insights/react";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import Home from "./views/Home";
import Favoritos from "./views/Favoritos";
import Carrinho from "./views/Carrinho";
import PagamentoRetorno from "./views/PagamentoRetorno";
import ProdutoDetalhe from "./views/ProdutoDetalhe";
import Login from "./views/Login";
import ResetarSenha from "./views/ResetarSenha";
import MinhaConta from "./views/MinhaConta";
import VerifyAccount from "./views/VerifyAccount";
import Privacidade from "./views/Privacidade";
import Termos from "./views/Termos";
import AdminRoute from "./components/auth/AdminRoute";

import AdminLogin from "./views/Admin/AdminLogin";
import AdminDashboard from "./views/Admin/AdminDashboard";
import CadastrarProduto from "./views/Admin/CadastrarProduto";
import ControleEstoque from "./views/Admin/ControleEstoque";
import Pedidos from "./views/Admin/Pedidos";

import { CarrinhoProvider } from "./context/CarrinhoContext";
import { FavoritosProvider } from "./context/FavoritosContext";
import useInactivityLogout from "./hooks/useInactivityLogout";

function ScrollToHashElement() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  }, [location]);

  return null;
}

function AppContent() {
  useInactivityLogout();

  return (
    <FavoritosProvider>
      <CarrinhoProvider>
        {/* Canvas escuro editorial #031933 com tipografia Cream */}
        <div className="min-h-screen bg-canvas text-cream font-display selection:bg-surface selection:text-cream flex flex-col justify-between overflow-x-hidden antialiased">
          <div className="flex-1 flex flex-col">
            <Header />
            <ScrollToHashElement />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/favoritos" element={<Favoritos />} />
                <Route path="/carrinho" element={<Carrinho />} />
                <Route
                  path="/pagamento/retorno"
                  element={<PagamentoRetorno />}
                />
                <Route path="/produto/:id" element={<ProdutoDetalhe />} />
                <Route path="/login" element={<Login />} />
                <Route path="/resetar-senha" element={<ResetarSenha />} />
                <Route path="/minha-conta" element={<MinhaConta />} />
                <Route path="/verify/:token" element={<VerifyAccount />} />
                <Route path="/privacidade" element={<Privacidade />} />
                <Route path="/termos" element={<Termos />} />

                <Route path="/admin" element={<AdminLogin />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route
                  path="/admin/dashboard"
                  element={
                    <AdminRoute>
                      <AdminDashboard />
                    </AdminRoute>
                  }
                />
                <Route
                  path="/admin/cadastrar-produto"
                  element={
                    <AdminRoute>
                      <CadastrarProduto />
                    </AdminRoute>
                  }
                />
                <Route
                  path="/admin/controle-estoque"
                  element={
                    <AdminRoute>
                      <ControleEstoque />
                    </AdminRoute>
                  }
                />
                <Route
                  path="/admin/pedidos"
                  element={
                    <AdminRoute>
                      <Pedidos />
                    </AdminRoute>
                  }
                />
              </Routes>
            </main>
          </div>
          <Footer />
        </div>
      </CarrinhoProvider>
    </FavoritosProvider>
  );
}

export default function App() {
  const googleClientId =
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
    process.env.REACT_APP_GOOGLE_CLIENT_ID ||
    "876229664192-tl58jqe3348hbc06t27fv60fnr6c81f6.apps.googleusercontent.com";

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <Router>
        <AppContent />
        <SpeedInsights />
      </Router>
    </GoogleOAuthProvider>
  );
}