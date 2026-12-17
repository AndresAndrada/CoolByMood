"use client";

import { type FormEvent, useEffect, useRef } from "react";

import ButtonPrimary from "@/components/ui/buttons/button-primary";
import { CHECKOUT_LIMITS } from "@/lib/validation/checkout";
import type {
  CheckoutField,
  CheckoutFieldErrors,
  CheckoutFormValues,
} from "@/stores/use-checkout";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

const labelClass = "block text-sm font-medium text-ink";
const helperClass = "mt-1 text-sm leading-relaxed text-ink/60";
const errorClass = "mt-1 text-sm leading-relaxed text-red-600";

const FIELD_IDS: Record<CheckoutField, string> = {
  fullName: "checkout-full-name",
  phone: "checkout-phone",
  address: "checkout-address",
  email: "checkout-email",
  deliveryNotes: "checkout-delivery-notes",
};

function inputClass(hasError: boolean): string {
  return [
    "mt-2 block min-h-11 w-full border bg-white px-3 py-2 text-base text-ink outline-none transition-colors placeholder:text-ink/40",
    hasError ? "border-red-400" : "border-ink/20",
    focusRing,
  ].join(" ");
}

function describe(...ids: Array<string | undefined>): string | undefined {
  const valid = ids.filter((id): id is string => id !== undefined);
  return valid.length > 0 ? valid.join(" ") : undefined;
}

export type CheckoutFormProps = {
  values: CheckoutFormValues;
  errors: CheckoutFieldErrors;
  validationAttempted: boolean;
  submitCount: number;
  isRefreshing: boolean;
  onChange: (field: CheckoutField, value: string) => void;
  onSubmit: () => void;
};

/**
 * Guest checkout form (Spec 002, RF-009/RF-010/RF-011/RF-021, RD27/RD28).
 *
 * Presentation-only: it receives the form state from `useCheckout` (owned by
 * `CheckoutView`) and renders Spanish labels, helpers, field errors and an
 * error summary. Values are never truncated; over-limit input is rejected by
 * validation instead of `maxLength`.
 */
export function CheckoutForm({
  values,
  errors,
  validationAttempted,
  submitCount,
  isRefreshing,
  onChange,
  onSubmit,
}: CheckoutFormProps) {
  const summaryRef = useRef<HTMLDivElement>(null);

  const errorEntries = (
    Object.entries(errors) as Array<[CheckoutField, string | undefined]>
  ).filter((entry): entry is [CheckoutField, string] => entry[1] !== undefined);

  const hasErrors = errorEntries.length > 0;
  // Focus once per failed submit, not on every field edit.
  const focusableErrorCount =
    validationAttempted && hasErrors ? submitCount : 0;

  useEffect(() => {
    if (focusableErrorCount > 0) {
      summaryRef.current?.focus();
    }
  }, [focusableErrorCount]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isRefreshing) {
      return;
    }

    onSubmit();
  }

  const fullNameError = errors.fullName;
  const phoneError = errors.phone;
  const addressError = errors.address;
  const emailError = errors.email;
  const deliveryNotesError = errors.deliveryNotes;

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-8">
      {validationAttempted && hasErrors ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="checkout-error-summary-title"
          className={`border border-red-200 bg-red-50 p-4 sm:p-5 ${focusRing}`}
        >
          <h2
            id="checkout-error-summary-title"
            className="font-display text-lg font-semibold text-ink"
          >
            Revisá los datos del pedido
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink/80">
            {errorEntries.map(([field, message]) => (
              <li key={field}>
                <a
                  href={`#${FIELD_IDS[field]}`}
                  className={`font-medium text-red-700 underline underline-offset-2 ${focusRing}`}
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <section aria-labelledby="checkout-data-heading" className="space-y-5">
        <h2
          id="checkout-data-heading"
          className="font-display text-xl font-semibold tracking-tight text-ink"
        >
          Tus datos
        </h2>

        <div>
          <label htmlFor={FIELD_IDS.fullName} className={labelClass}>
            Nombre y apellido
          </label>
          <input
            id={FIELD_IDS.fullName}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => onChange("fullName", event.target.value)}
            aria-invalid={fullNameError ? true : undefined}
            aria-describedby={describe(
              fullNameError ? `${FIELD_IDS.fullName}-error` : undefined,
            )}
            className={inputClass(Boolean(fullNameError))}
          />
          {fullNameError ? (
            <p id={`${FIELD_IDS.fullName}-error`} className={errorClass}>
              {fullNameError}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={FIELD_IDS.phone} className={labelClass}>
            Teléfono de contacto
          </label>
          <input
            id={FIELD_IDS.phone}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => onChange("phone", event.target.value)}
            aria-invalid={phoneError ? true : undefined}
            aria-describedby={describe(
              `${FIELD_IDS.phone}-help`,
              phoneError ? `${FIELD_IDS.phone}-error` : undefined,
            )}
            className={inputClass(Boolean(phoneError))}
          />
          <p id={`${FIELD_IDS.phone}-help`} className={helperClass}>
            Podés usar +54 9 con espacios o guiones.
          </p>
          {phoneError ? (
            <p id={`${FIELD_IDS.phone}-error`} className={errorClass}>
              {phoneError}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={FIELD_IDS.email} className={labelClass}>
            Correo electrónico (opcional)
          </label>
          <input
            id={FIELD_IDS.email}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => onChange("email", event.target.value)}
            aria-invalid={emailError ? true : undefined}
            aria-describedby={describe(
              `${FIELD_IDS.email}-help`,
              emailError ? `${FIELD_IDS.email}-error` : undefined,
            )}
            className={inputClass(Boolean(emailError))}
          />
          <p id={`${FIELD_IDS.email}-help`} className={helperClass}>
            Opcional; si lo dejás vacío no lo usamos.
          </p>
          {emailError ? (
            <p id={`${FIELD_IDS.email}-error`} className={errorClass}>
              {emailError}
            </p>
          ) : null}
        </div>
      </section>

      <section aria-labelledby="checkout-delivery-heading" className="space-y-5">
        <h2
          id="checkout-delivery-heading"
          className="font-display text-xl font-semibold tracking-tight text-ink"
        >
          Entrega
        </h2>

        <div>
          <label htmlFor={FIELD_IDS.address} className={labelClass}>
            Dirección de entrega
          </label>
          <input
            id={FIELD_IDS.address}
            name="address"
            type="text"
            required
            autoComplete="street-address"
            value={values.address}
            onChange={(event) => onChange("address", event.target.value)}
            aria-invalid={addressError ? true : undefined}
            aria-describedby={describe(
              `${FIELD_IDS.address}-help`,
              addressError ? `${FIELD_IDS.address}-error` : undefined,
            )}
            className={inputClass(Boolean(addressError))}
          />
          <p id={`${FIELD_IDS.address}-help`} className={helperClass}>
            Calle y número, dentro de Córdoba.
          </p>
          {addressError ? (
            <p id={`${FIELD_IDS.address}-error`} className={errorClass}>
              {addressError}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="checkout-locality" className={labelClass}>
            Localidad
          </label>
          <input
            id="checkout-locality"
            name="locality"
            type="text"
            readOnly
            aria-readonly="true"
            value={CHECKOUT_LIMITS.locality}
            aria-describedby="checkout-locality-help"
            className={`mt-2 block min-h-11 w-full border border-ink/20 bg-paper px-3 py-2 text-base text-ink/70 outline-none ${focusRing}`}
          />
          <p id="checkout-locality-help" className={helperClass}>
            Por ahora entregamos solo en Córdoba.
          </p>
        </div>

        <div>
          <label htmlFor={FIELD_IDS.deliveryNotes} className={labelClass}>
            Notas de entrega (opcional)
          </label>
          <textarea
            id={FIELD_IDS.deliveryNotes}
            name="deliveryNotes"
            rows={3}
            value={values.deliveryNotes}
            onChange={(event) =>
              onChange("deliveryNotes", event.target.value)
            }
            aria-invalid={deliveryNotesError ? true : undefined}
            aria-describedby={describe(
              `${FIELD_IDS.deliveryNotes}-help`,
              deliveryNotesError
                ? `${FIELD_IDS.deliveryNotes}-error`
                : undefined,
            )}
            className={`${inputClass(Boolean(deliveryNotesError))} min-h-24 resize-y`}
          />
          <p id={`${FIELD_IDS.deliveryNotes}-help`} className={helperClass}>
            Indicaciones para coordinar la entrega, por ejemplo timbre o piso.
          </p>
          {deliveryNotesError ? (
            <p id={`${FIELD_IDS.deliveryNotes}-error`} className={errorClass}>
              {deliveryNotesError}
            </p>
          ) : null}
        </div>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <ButtonPrimary
          type="submit"
          disabled={isRefreshing}
          className={`inline-flex min-h-11 items-center justify-center border border-cobalt bg-cobalt px-6 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 ${focusRing} disabled:cursor-not-allowed disabled:opacity-50`}
        >
          Revisar pedido
        </ButtonPrimary>
        {isRefreshing ? (
          <p role="status" className="text-sm leading-relaxed text-ink/60">
            Actualizando precios…
          </p>
        ) : null}
      </div>
    </form>
  );
}
