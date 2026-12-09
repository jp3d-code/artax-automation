export const inquiryTypes = {
  "consulta-tecnica": "Consulta técnica",
  cotizacion: "Solicitud de cotización",
  soporte: "Soporte y mantenimiento",
  otra: "Otra consulta",
} as const;

export type InquiryType = keyof typeof inquiryTypes;

export const inquiryLimits = {
  name: 100,
  company: 140,
  email: 254,
  phone: 35,
  description: 3000,
};

export type InquiryField =
  | "name"
  | "company"
  | "email"
  | "phone"
  | "type"
  | "interest"
  | "description";

export type InquiryValues = Record<InquiryField, string>;

export type InquiryErrors = Partial<Record<InquiryField, string>>;

export type InquiryOption = {
  value: string;
  label: string;
};

type ValidInquiry = InquiryValues & { type: InquiryType };

type Validation =
  | { ok: true; data: ValidInquiry }
  | { ok: false; errors: InquiryErrors };

export type InquiryResult =
  | { ok: true }
  | { ok: false; message: string; errors?: InquiryErrors };

export const unavailableMessage =
  "Por ahora no podemos recibir solicitudes. Tus datos siguen en el formulario. Inténtalo más tarde.";

export function validateInquiry(value: unknown, interests: readonly InquiryOption[]): Validation {
  const input = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  const read = (field: InquiryField) => {
    const entry = input[field];
    return typeof entry === "string" ? entry.trim() : "";
  };
  const name = read("name");
  const company = read("company");
  const email = read("email");
  const phone = read("phone");
  const type = read("type");
  const interest = read("interest");
  const description = read("description");

  const errors: InquiryErrors = {};

  if (name.length < 2 || name.length > inquiryLimits.name) {
    errors.name = "Escribe tu nombre completo (entre 2 y 100 caracteres).";
  }
  if (company.length < 2 || company.length > inquiryLimits.company) {
    errors.company = "Escribe el nombre de tu empresa (entre 2 y 140 caracteres).";
  }
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || email.length > inquiryLimits.email) {
    errors.email = "Introduce un correo electrónico válido.";
  }
  if (phone && (!/^[+\d() .-]+$/.test(phone) || phone.length > inquiryLimits.phone || phone.replace(/\D/g, "").length < 6)) {
    errors.phone = "Introduce un teléfono válido o deja este campo vacío.";
  }
  if (!Object.hasOwn(inquiryTypes, type)) errors.type = "Selecciona un tipo de consulta.";
  if (interest && !interests.some((option) => option.value === interest)) {
    errors.interest = "Selecciona un servicio o solución del listado.";
  }
  if (description.length < 15 || description.length > inquiryLimits.description) {
    errors.description = "Usa entre 15 y 3000 caracteres para describir tu necesidad.";
  }

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    data: { name, company, email, phone, type: type as InquiryType, interest, description },
  };
}
