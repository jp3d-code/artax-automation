import { inquiryTypes, type InquiryType, type InquiryValues } from "./inquiry";

type DeliveryDetails = {
  inquiry: InquiryValues & { type: InquiryType };
  interestLabel?: string;
  idempotencyKey: string;
};

export async function deliverInquiry({ inquiry, interestLabel, idempotencyKey }: DeliveryDetails) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.INQUIRY_FROM_EMAIL?.trim();
  const to = process.env.INQUIRY_TO_EMAIL?.trim();

  if (!apiKey || !from || !to) return "unavailable" as const;

  const type = inquiryTypes[inquiry.type];
  const text = [
    `Tipo de consulta: ${type}`,
    `Nombre: ${inquiry.name}`,
    `Empresa: ${inquiry.company}`,
    `Correo: ${inquiry.email}`,
    `Teléfono: ${inquiry.phone || "Sin indicar"}`,
    `Servicio o solución: ${interestLabel || "Sin definir"}`,
    "",
    inquiry.description,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `artax-inquiry/${idempotencyKey}`,
      },
      body: JSON.stringify({ from, to: [to], reply_to: inquiry.email, subject: `Artax Automation · ${type}`, text }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) return "failed" as const;

    const receipt: unknown = await response.json();
    const accepted = receipt && typeof receipt === "object" && "id" in receipt;
    return accepted && typeof receipt.id === "string" && receipt.id.trim() ? "accepted" as const : "failed" as const;
  } catch {
    return "failed" as const;
  }
}
