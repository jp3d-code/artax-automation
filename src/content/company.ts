type CompanyContact = {
  email: string | null;
  phone: string | null;
  whatsapp: string | null;
  address: string | null;
};

type CompanyProfile = {
  name: string;
  description: string;
  contact: CompanyContact;
  links: { label: string; href: string }[];
  team: { name: string; role: string; description?: string; image?: string }[];
  facilities: { name: string; description: string; image?: string }[];
};

export const company: CompanyProfile = {
  name: "Artax Automation",
  description: "Ingeniería, automatización industrial e integración de sistemas de control.",
  contact: { email: null, phone: null, whatsapp: null, address: null },
  links: [],
  team: [],
  facilities: [],
};

export function whatsappLink(interest?: string) {
  const digits = company.contact.whatsapp?.replace(/[+\s()-]/g, "");
  if (!digits || !/^[1-9]\d{6,14}$/.test(digits)) return undefined;
  const message = interest
    ? `Hola, Artax Automation. Quisiera información sobre ${interest}.`
    : "Hola, Artax Automation. Quisiera conversar sobre una necesidad de automatización industrial.";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
