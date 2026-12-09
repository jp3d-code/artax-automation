import { deliverInquiry } from "@/lib/inquiry-delivery";
import { interests } from "@/lib/inquiry-options";
import { unavailableMessage, validateInquiry, type InquiryResult } from "@/lib/inquiry";

const invalidRequest = "No pudimos leer tu solicitud. Revisa los datos e inténtalo de nuevo.";
const maxBodyBytes = 32_768;

function respond(body: InquiryResult, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

async function readPayload(request: Request): Promise<unknown> {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    throw new Error("Expected JSON");
  }

  const reader = request.body?.getReader();
  if (!reader) throw new Error("Expected a request body");

  const decoder = new TextDecoder();
  let body = "";
  let byteCount = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    byteCount += value.byteLength;
    if (byteCount > maxBodyBytes) {
      await reader.cancel();
      throw new Error("Request body exceeds limit");
    }
    body += decoder.decode(value, { stream: true });
  }

  return JSON.parse(body + decoder.decode());
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await readPayload(request);
  } catch {
    return respond({ ok: false, message: invalidRequest }, 400);
  }

  const idempotencyKey = request.headers.get("Idempotency-Key");
  if (!idempotencyKey || !/^[a-f0-9]{32}$/.test(idempotencyKey)) {
    return respond({ ok: false, message: invalidRequest }, 400);
  }

  const validation = validateInquiry(payload, interests);
  if (!validation.ok) {
    return respond({ ok: false, message: "Revisa los campos indicados.", errors: validation.errors }, 422);
  }

  const delivery = await deliverInquiry({
    inquiry: validation.data,
    interestLabel: interests.find(({ value }) => value === validation.data.interest)?.label,
    idempotencyKey,
  });

  if (delivery === "unavailable") return respond({ ok: false, message: unavailableMessage }, 503);
  if (delivery === "failed") {
    return respond({ ok: false, message: "No pudimos enviar tu solicitud. Tus datos siguen en el formulario. Inténtalo de nuevo." }, 502);
  }

  return respond({ ok: true }, 200);
}
