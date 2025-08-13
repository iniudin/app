/* eslint-disable @typescript-eslint/no-explicit-any */
import { z } from "zod"
import type { FieldConfig } from "@/types/form-builder"

export function generateZodSchema(fields: FieldConfig[]) {
  const schemaShape: Record<string, any> = {}

  for (const field of fields) {
    let validator: z.ZodTypeAny

    switch (field.type) {
      case "number": {
        let numberValidator = z
          .number({ message: `${field.label} harus berupa angka` })
          .refine((n) => !isNaN(n), { message: `${field.label} tidak valid` })

        if (field.min !== undefined) {
          numberValidator = numberValidator.min(field.min, {
            message: `${field.label} minimal ${field.min}`,
          })
        }
        if (field.max !== undefined) {
          numberValidator = numberValidator.max(field.max, {
            message: `${field.label} maksimal ${field.max}`,
          })
        }

        validator = z.preprocess(
          (val) => (val === "" || val === null ? undefined : Number(val)),
          numberValidator
        )
        break
      }

      case "phone":
        validator = z
          .string({ message: `${field.label} wajib diisi` })
          .regex(/^(\+62|0)[0-9]{8,13}$/, {
            message: `${field.label} tidak valid (gunakan format +62 atau 0)`,
          })
        break

      case "date": {
        let dateValidator = z.date({ message: `${field.label} tidak valid` })
        if (field.minDate) {
          dateValidator = dateValidator.min(new Date(field.minDate), {
            message: `${field.label} minimal ${field.minDate}`,
          })
        }
        if (field.maxDate) {
          dateValidator = dateValidator.max(new Date(field.maxDate), {
            message: `${field.label} maksimal ${field.maxDate}`,
          })
        }

        validator = z.preprocess(
          (val: string | number | Date) => {
            if (!val) return undefined
            const d = new Date(val)
            return isNaN(d.getTime()) ? undefined : d
          },
          dateValidator
        )
        break
      }

      case "daterange":
        validator = z
          .object({
            startDate: z.date({ message: `Tanggal mulai pada ${field.label} tidak valid` }),
            endDate: z.date({ message: `Tanggal akhir pada ${field.label} tidak valid` }),
          })
          .refine((range) => range.startDate <= range.endDate, {
            message: `${field.label} tanggal mulai harus sebelum tanggal akhir`,
          })
        break

      case "checkbox":
        validator = z.boolean({
          message: `${field.label} harus berupa pilihan benar/salah`,
        })
        break

      case "select":
        if (field.multiple) {
          validator = z
            .array(z.string({ message: `Pilihan pada ${field.label} tidak valid` }))
            .min(1, { message: `Pilih minimal satu ${field.label}` })
        } else {
          validator = z
            .string({ message: `${field.label} wajib dipilih` })
            .min(1, { message: `${field.label} wajib dipilih` })
        }
        break

      case "file":
        if (field.multiple) {
          validator = z
            .array(z.instanceof(File))
            .min(1, { message: `${field.label} minimal 1 file` })
            .refine(files => !field.maxFiles || files.length <= field.maxFiles, {
              message: `${field.label} maksimal ${field.maxFiles} file`,
            })
            .refine(files => files.every(f => !field.maxSize || f.size <= field.maxSize * 1024 * 1024), {
              message: `${field.label} maksimal ${field.maxSize}MB per file`,
            })
            .refine(files => files.every(f => !field.accept || field.accept.split(",").some(type => f.type.match(type.trim()))), {
              message: `${field.label} format tidak valid`,
            })
        } else {
          validator = z
            .instanceof(File)
            .refine(file => file.size > 0, { message: `${field.label} tidak boleh kosong` })
            .refine(file => !field.maxSize || file.size <= field.maxSize * 1024 * 1024, {
              message: `${field.label} maksimal ${field.maxSize}MB`,
            })
            .refine(file => !field.accept || field.accept.split(",").some(type => file.type.match(type.trim())), {
              message: `${field.label} format tidak valid`,
            })
        }
        break

      default:
        validator = z
          .string({ message: `${field.label} wajib diisi` })
          .min(1, { message: `${field.label} wajib diisi` })
    }

    if (!field.required) {
      validator = validator.optional().nullable()
    }

    const keys = field.key.split(".")
    let current = schemaShape
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i]
      if (i === keys.length - 1) {
        current[k] = validator
      } else {
        if (!current[k]) current[k] = {}
        current = current[k]
      }
    }
  }

  function toZod(obj: Record<string, any>): z.ZodObject<any> {
    const shape: Record<string, any> = {}
    for (const key in obj) {
      shape[key] =
        obj[key] instanceof z.ZodType ? obj[key] : toZod(obj[key])
    }
    return z.object(shape)
  }

  return toZod(schemaShape)
}
