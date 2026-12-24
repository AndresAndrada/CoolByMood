"use client";

import { useCallback, useState } from "react";

import {
  CHECKOUT_LIMITS,
  validateCheckoutInput,
  type CheckoutInput,
} from "@/lib/validation/checkout";

/**
 * Guest-checkout form state and local validation (Spec 002, RF-009/RF-010/
 * RF-011/RF-021, RD27/RD28).
 *
 * The hook owns the editable field values, Spanish field errors and the
 * locally validated customer. It reuses the shared `validateCheckoutInput`
 * schema and never calls the network: server submission is handled by the
 * handoff hook. The locality is fixed to `CHECKOUT_LIMITS.locality` and is
 * not user-editable.
 */

export type CheckoutField =
  | "fullName"
  | "phone"
  | "address"
  | "email"
  | "deliveryNotes";

export type CheckoutFormValues = Record<CheckoutField, string>;

export type CheckoutFieldErrors = Partial<Record<CheckoutField, string>>;

const EMPTY_VALUES: CheckoutFormValues = {
  fullName: "",
  phone: "",
  address: "",
  email: "",
  deliveryNotes: "",
};

const EDITABLE_FIELDS: readonly CheckoutField[] = [
  "fullName",
  "phone",
  "address",
  "email",
  "deliveryNotes",
];

function isEditableField(field: string): field is CheckoutField {
  return (EDITABLE_FIELDS as readonly string[]).includes(field);
}

export type UseCheckoutResult = {
  values: CheckoutFormValues;
  errors: CheckoutFieldErrors;
  validationAttempted: boolean;
  submitCount: number;
  validatedCustomer: CheckoutInput | null;
  setField: (field: CheckoutField, value: string) => void;
  submit: () => CheckoutInput | null;
};

export function useCheckout(): UseCheckoutResult {
  const [values, setValues] = useState<CheckoutFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<CheckoutFieldErrors>({});
  const [validationAttempted, setValidationAttempted] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);
  const [validatedCustomer, setValidatedCustomer] =
    useState<CheckoutInput | null>(null);

  const setField = useCallback((field: CheckoutField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));

    setErrors((current) => {
      if (current[field] === undefined) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });

    // A local edit invalidates the previous review/handoff preview.
    setValidatedCustomer(null);
  }, []);

  const submit = useCallback((): CheckoutInput | null => {
    setSubmitCount((count) => count + 1);
    setValidationAttempted(true);

    const result = validateCheckoutInput({
      ...values,
      locality: CHECKOUT_LIMITS.locality,
    });

    if (!result.ok) {
      const nextErrors: CheckoutFieldErrors = {};

      for (const issue of result.errors) {
        if (!isEditableField(issue.field)) {
          continue;
        }

        // Keep only the first message per field.
        if (nextErrors[issue.field] === undefined) {
          nextErrors[issue.field] = issue.message;
        }
      }

      setErrors(nextErrors);
      setValidatedCustomer(null);
      return null;
    }

    setErrors({});
    setValidatedCustomer(result.data);
    return result.data;
  }, [values]);

  return {
    values,
    errors,
    validationAttempted,
    submitCount,
    validatedCustomer,
    setField,
    submit,
  };
}
