import * as brevo from "@getbrevo/brevo";

const apiInstance = new brevo.TransactionalEmailsApi();
if (process.env.BREVO_API_KEY) {
  apiInstance.setApiKey(
    brevo.TransactionalEmailsApiApiKeys.apiKey,
    process.env.BREVO_API_KEY
  );
}

export async function enviarEmail(para, nome, assunto, htmlContent) {
  if (!process.env.BREVO_API_KEY) return;
  await apiInstance.sendTransacEmail({
    to: [{ email: para, name: nome }],
    sender: { name: "Queen Store", email: "contato@queenstore.store" },
    subject: assunto,
    htmlContent,
  });
}

export function emailConfirmacaoPedido(nome, pedidoId, itens, valorTotal) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 40px 20px; background: #031933; color: #ffedd7; border: 1px dashed #184173; border-radius: 12px; text-align: center;">
      <h1 style="color: #ffedd7;">QUEEN STORE</h1>
      <p style="color: #d49b42; font-size: 20px;">Olá, <strong>${nome}</strong>!</p>
      <h2>Seu pedido foi recebido!</h2>
      <p style="font-size: 24px; font-weight: bold;">Pedido #${pedidoId}</p>
      <p style="font-size: 16px;">
        ${itens.map((i) => `${i.nome} × ${i.quantidade} — R$ ${(i.preco * i.quantidade).toFixed(2)}`).join("<br>")}
      </p>
      <p style="font-size: 22px; font-weight: bold; color: #d49b42;">Total: R$ ${Number(valorTotal).toFixed(2)}</p>
      <p style="font-size: 14px; margin-top: 24px;">Dúvidas? WhatsApp: (31) 97255-2077</p>
    </div>
  `;
}

export function emailVerificacaoConta(nome, verifyLink) {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 40px 20px; background: #031933; color: #ffedd7; border: 1px dashed #184173; border-radius: 12px; text-align: center;">
      <h1>QUEEN STORE</h1>
      <p style="color: #d49b42; font-size: 20px;">Olá, <strong>${nome}</strong>!</p>
      <h2>Confirme sua conta</h2>
      <a href="${verifyLink}" style="background:#0b2b52;color:#ffedd7;padding:14px 28px;border-radius:36px;text-decoration:none;font-weight:bold;display:inline-block;margin:20px 0;">
        CONFIRMAR CONTA AGORA
      </a>
      <p style="font-size: 12px;">Link expira em 24 horas: ${verifyLink}</p>
    </div>
  `;
}

export function emailRecuperacaoSenha(nome, resetLink) {
  const nomeSeguro = String(nome).replace(/[&<>"']/g, (caractere) => {
    const entidades = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entidades[caractere];
  });

  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 40px 20px; background: #031933; color: #ffedd7; border: 1px dashed #184173; border-radius: 12px; text-align: center;">
      <h1>QUEEN STORE</h1>
      <p style="color: #d49b42; font-size: 20px;">Olá, <strong>${nomeSeguro}</strong>!</p>
      <h2>Redefina sua senha</h2>
      <p>Recebemos uma solicitação para alterar a senha da sua conta.</p>
      <a href="${resetLink}" style="background:#0b2b52;color:#ffedd7;padding:14px 28px;border-radius:36px;text-decoration:none;font-weight:bold;display:inline-block;margin:20px 0;">
        CRIAR NOVA SENHA
      </a>
      <p style="font-size: 12px;">Este link expira em 1 hora. Se você não solicitou a alteração, ignore este email.</p>
    </div>
  `;
}

export function emailStatusPedido(nome, pedidoId, status) {
  const mensagens = {
    pago: "Seu pagamento foi confirmado!",
    enviado: "Seu pedido foi enviado!",
    entregue: "Seu pedido foi entregue!",
    concluido: "Pedido concluído! Obrigada pela preferência.",
  };
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 40px 20px; background: #031933; color: #ffedd7; border: 1px dashed #184173; border-radius: 12px; text-align: center;">
      <h1>QUEEN STORE</h1>
      <p style="color: #d49b42; font-size: 20px;">Olá, <strong>${nome}</strong>!</p>
      <h2>${mensagens[status] || "Status atualizado!"}</h2>
      <p style="font-size: 22px; font-weight: bold;">Pedido #${pedidoId}</p>
    </div>
  `;
}
