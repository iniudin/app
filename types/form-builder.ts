/* eslint-disable @typescript-eslint/no-explicit-any */
export type FieldType =
  | "text"
  | "email"
  | "phone"
  | "password"
  | "number"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio"
  | "date"
  | "daterange"
  | "file"

export interface BaseFieldConfig {
  key: string
  label: string
  placeholder?: string
  required?: boolean
  description?: string
  colSpan?: 1 | 2 | 3 | 4 | 6 | 12
}

export interface TextFieldConfig extends BaseFieldConfig {
  type: "text" | "email" | "password"
  minLength?: number
  maxLength?: number
}

export interface NumberFieldConfig extends BaseFieldConfig {
  type: "number"
  min?: number
  max?: number
  step?: number
}

export interface PhoneFieldConfig extends BaseFieldConfig {
  type: "phone"
}

export interface TextareaFieldConfig extends BaseFieldConfig {
  type: "textarea"
  rows?: number
  minLength?: number
  maxLength?: number
}

export interface SelectFieldConfig extends BaseFieldConfig {
  type: "select"
  options: Array<{ value: string; label: string }>
  multiple?: boolean
}

export interface CheckboxFieldConfig extends BaseFieldConfig {
  type: "checkbox"
}

export interface RadioFieldConfig extends BaseFieldConfig {
  type: "radio"
  options: Array<{ value: string; label: string }>
}

export interface DateFieldConfig extends BaseFieldConfig {
  type: "date"
  variant?: "single" | "range" | "birthdate"
  minDate?: string
  maxDate?: string
  yearRange?: { from: number; to: number }
}

export interface DateRangeFieldConfig extends BaseFieldConfig {
  type: "daterange"
  minDate?: string
  maxDate?: string
}

export interface FileFieldConfig extends BaseFieldConfig {
  type: "file"
  accept?: string // e.g., "image/*", ".pdf,.doc,.docx", etc.
  multiple?: boolean
  maxSize?: number // in MB
  maxFiles?: number
}

export type FieldConfig =
  | TextFieldConfig
  | NumberFieldConfig
  | PhoneFieldConfig
  | TextareaFieldConfig
  | SelectFieldConfig
  | CheckboxFieldConfig
  | RadioFieldConfig
  | DateFieldConfig
  | DateRangeFieldConfig
  | FileFieldConfig

export interface FormConfig {
  id: string
  title: string
  description?: string
  fields: FieldConfig[]
  submitButtonText?: string
  columns?: 1 | 2 | 3 | 4
}

export type FormValues = Record<string, any>

type FieldTypeMap<T extends FieldType, Required extends boolean> =
  T extends "text" | "email" | "password" | "textarea"
    ? Required extends true ? string : string | undefined
    : T extends "phone"
      ? Required extends true ? string : string | undefined
      : T extends "number"
        ? Required extends true ? number : number | undefined
        : T extends "select"
          ? Required extends true ? string | string[] : string | string[] | undefined
          : T extends "checkbox"
            ? Required extends true ? boolean : boolean | undefined
            : T extends "radio"
              ? Required extends true ? string : string | undefined
              : T extends "date"
                ? Required extends true ? Date : Date | undefined
                : T extends "daterange"
                  ? Required extends true ? { startDate: Date; endDate: Date } : { startDate: Date; endDate: Date } | undefined
                  : T extends "file"
                    ? Required extends true ? File | File[] : File | File[] | undefined
                    : any

export type InferFormSchema<T extends readonly FieldConfig[]> = {
  [K in T[number]["key"]]:
    T[number] extends { key: K; type: infer Type extends FieldType; required?: boolean }
      ? FieldTypeMap<Type, Extract<T[number], { key: K }>["required"] extends true ? true : false>
      : never
}

export const validationMessages = {
  required: (label: string) => `${label} wajib diisi.`,
  minLength: (label: string, min: number) => `${label} minimal ${min} karakter.`,
  maxLength: (label: string, max: number) => `${label} maksimal ${max} karakter.`,
  minNumber: (label: string, min: number) => `${label} minimal bernilai ${min}.`,
  maxNumber: (label: string, max: number) => `${label} maksimal bernilai ${max}.`,
  invalidEmail: "Format email tidak valid.",
  invalidPhone: "Nomor telepon tidak valid.",
  invalidDate: "Tanggal tidak valid.",
  invalidSelection: "Pilihan tidak valid."
}
