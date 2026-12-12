"use client";

import React from "react";
import { AuthProvider } from "@/context/AuthContext";
import App from "@/App";

export default function ClientApp() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}
