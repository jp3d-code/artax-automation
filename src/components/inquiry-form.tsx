"use client";

import { ArrowRight, Check, LoaderCircle, Send } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  inquiryLimits,
  inquiryTypes,
  unavailableMessage,
  validateInquiry,
  type InquiryErrors,
  type InquiryField,
  type InquiryOption,
  type InquiryResult,
  type InquiryValues,
} from "@/lib/inquiry";
import styles from "./inquiry.module.css";

type InterestGroup = { label: string; options: InquiryOption[] };
type FieldAttributes = {
  id: string;
  name: InquiryField;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
};

function inquiryFieldId(name: InquiryField) {
  return `inquiry-${name}`;
}

function Field({ name, label, required, error, hint, children }: {
  name: InquiryField;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: (attributes: FieldAttributes) => ReactNode;
}) {
  const id = inquiryFieldId(name);
  const descriptions = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");

  return (
    <div className={styles.field}>
      <label htmlFor={id}>
        {label} {required && <span className={styles.required} aria-hidden="true">*</span>}
      </label>
      {children({ id, name, "aria-invalid": error ? true : undefined, "aria-describedby": descriptions || undefined })}
      {hint && <p id={`${id}-hint`} className={styles.hint}>{hint}</p>}
      {error && <p id={`${id}-error`} className={styles.fieldError}>{error}</p>}
    </div>
  );
}

const blankValues: InquiryValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  type: "",
  interest: "",
  description: "",
};

function createIdempotencyKey() {
  const randomBytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(randomBytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function InquiryForm({ quote, initialInterest, interestGroups }: {
  quote: boolean;
  initialInterest?: InquiryOption;
  interestGroups: InterestGroup[];
}) {
  const initialValues = {
    ...blankValues,
    type: quote ? "cotizacion" : "consulta-tecnica",
    interest: initialInterest?.value ?? "",
  };
  const [values, setValues] = useState<InquiryValues>(initialValues);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [banner, setBanner] = useState<{ text: string; focus: string } | null>(null);
  const [pending, setPending] = useState(false);
  const [received, setReceived] = useState(false);
  const sending = useRef(false);
  const attempt = useRef<{ payload: string; key: string } | null>(null);
  const options = interestGroups.flatMap(({ options }) => options);
  const selectedLabel = options.find(({ value }) => value === values.interest)?.label;

  useEffect(() => {
    const target = received ? "inquiry-received" : banner?.focus;
    if (target && !pending) document.getElementById(target)?.focus();
  }, [banner, pending, received]);

  function update(field: InquiryField, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    if (errors[field]) setErrors((previous) => ({ ...previous, [field]: undefined }));
    if (banner) setBanner(null);
  }

  function showErrors(fields: InquiryErrors, message: string) {
    const firstField = Object.keys(blankValues).find((field) => fields[field as InquiryField]) as InquiryField | undefined;
    setErrors(fields);
    setBanner({ text: message, focus: firstField ? inquiryFieldId(firstField) : "inquiry-message" });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || received) return;

    const validation = validateInquiry(values, options);
    if (!validation.ok) {
      showErrors(validation.errors, "Revisa los campos indicados.");
      return;
    }

    sending.current = true;
    setPending(true);
    setErrors({});
    setBanner(null);

    try {
      const payload = JSON.stringify(validation.data);
      if (attempt.current?.payload !== payload) attempt.current = { payload, key: createIdempotencyKey() };

      const response = await fetch("/api/solicitudes", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.key },
        body: payload,
        signal: AbortSignal.timeout(12000),
      });
      const result: InquiryResult = await response.json();

      if (response.ok && result.ok === true) {
        setReceived(true);
        return;
      }

      if (result.ok === false) showErrors(result.errors ?? {}, result.message);
      else showErrors({}, unavailableMessage);
    } catch {
      showErrors({}, "No pudimos conectar con el formulario. Tus datos siguen aquí. Inténtalo de nuevo.");
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  if (received) {
    return (
      <section className={`${styles.card} ${styles.received}`} aria-labelledby="inquiry-received">
        <div className={styles.receivedIcon}><Check size={28} aria-hidden="true" /></div>
        <h2 id="inquiry-received" tabIndex={-1}>Recibimos tu solicitud</h2>
        <p>Gracias por escribirnos. Usaremos el correo indicado para responderte sobre tu consulta.</p>
        <Link className={styles.textLink} href="/servicios">Explorar servicios <ArrowRight size={16} aria-hidden="true" /></Link>
      </section>
    );
  }

  return (
    <section className={styles.card} aria-labelledby="inquiry-heading" id="formulario">
      <h2 id="inquiry-heading">{quote ? "Cuéntanos qué necesitas" : "Escríbenos"}</h2>
      <p className={styles.formIntro}>Los campos marcados con <span className={styles.required} aria-hidden="true">*</span><span className={styles.visuallyHidden}>asterisco</span> son obligatorios.</p>

      <p role="status" className={styles.visuallyHidden}>{pending ? "Enviando solicitud…" : ""}</p>
      <noscript><p className={styles.errorBanner}>Activa JavaScript para enviar el formulario desde esta página.</p></noscript>

      <form onSubmit={submit} action="/api/solicitudes" method="post" noValidate aria-busy={pending}>
        {banner && (
          <div className={styles.errorBanner} role="alert" id="inquiry-message" tabIndex={-1}>{banner.text}</div>
        )}
        <fieldset disabled={pending} className={styles.fieldset}>
          <div className={styles.fields}>
            <Field name="name" label="Nombre completo" error={errors.name} required>
              {(attributes) => <input {...attributes} type="text" autoComplete="name" maxLength={inquiryLimits.name} required value={values.name} onChange={(event) => update("name", event.target.value)} />}
            </Field>
            <Field name="company" label="Empresa" error={errors.company} required>
              {(attributes) => <input {...attributes} type="text" autoComplete="organization" maxLength={inquiryLimits.company} required value={values.company} onChange={(event) => update("company", event.target.value)} />}
            </Field>
            <Field name="email" label="Correo electrónico" error={errors.email} required>
              {(attributes) => <input {...attributes} type="email" autoComplete="email" maxLength={inquiryLimits.email} required value={values.email} onChange={(event) => update("email", event.target.value)} />}
            </Field>
            <Field name="phone" label="Teléfono (opcional)" error={errors.phone}>
              {(attributes) => <input {...attributes} type="tel" autoComplete="tel" maxLength={inquiryLimits.phone} value={values.phone} onChange={(event) => update("phone", event.target.value)} />}
            </Field>
          </div>
          <Field name="type" label="Tipo de consulta" error={errors.type} required>
            {(attributes) => (
              <select {...attributes} required value={values.type} onChange={(event) => update("type", event.target.value)}>
                {Object.entries(inquiryTypes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            )}
          </Field>
          <Field name="interest" label="Servicio o solución de interés" error={errors.interest}>
            {(attributes) => (
              <>
                <select {...attributes} value={values.interest} onChange={(event) => update("interest", event.target.value)}>
                  <option value="">Por definir</option>
                  {interestGroups.map((group) => (
                    <optgroup key={group.label} label={group.label}>
                      {group.options.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
                    </optgroup>
                  ))}
                </select>
                {selectedLabel && selectedLabel.length > 30 && (
                  <p className={`${styles.hint} ${styles.selectedLabel}`} aria-hidden="true">{selectedLabel}</p>
                )}
              </>
            )}
          </Field>
          <Field name="description" label="Descripción de la necesidad" error={errors.description} required hint="Describe el proceso, los equipos y el resultado esperado si ya los conoces.">
            {(attributes) => <textarea {...attributes} required rows={5} maxLength={inquiryLimits.description} value={values.description} onChange={(event) => update("description", event.target.value)} />}
          </Field>
        </fieldset>

        <p className={styles.privacy}>Artax Automation usará estos datos para gestionar y responder tu solicitud.</p>
        <button className={styles.submit} type="submit" disabled={pending}>
          {pending ? "Enviando solicitud…" : "Enviar solicitud"}
          {pending ? <LoaderCircle className={styles.spinner} size={18} aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}
        </button>
      </form>
    </section>
  );
}
