/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form } from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { FormConfig } from "@/types/form-builder"
import { generateZodSchema } from "@/lib/form-validation"
import { FormFieldRenderer } from "./form-field-renderer"
import { cn } from "@/lib/utils"

interface DynamicFormProps {
  config: FormConfig
  onSubmit: (data: any) => void | Promise<void>
  defaultValues?: any
  isLoading?: boolean
}

export function DynamicForm({
  config,
  onSubmit,
  defaultValues,
  isLoading = false }: DynamicFormProps
) {
  const schema = generateZodSchema(config.fields)
  const form = useForm<any>({
    resolver: zodResolver(schema),
    defaultValues,
  })

  const handleSubmit = async (data: any) => {
    try {
      await onSubmit(data)
    } catch (error) {
      console.error("Form submission error:", error)
    }
  }

  const columns = config.columns || 1
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  }

  const getColSpanClass = (colSpan?: number) => {
    if (!colSpan || columns === 1) return ""

    const spanClasses = {
      1: "",
      2: columns >= 2 ? "md:col-span-2" : "",
      3: columns >= 3 ? "lg:col-span-3" : columns >= 2 ? "md:col-span-2" : "",
      4: columns >= 4 ? "lg:col-span-4" : columns >= 3 ? "lg:col-span-3" : columns >= 2 ? "md:col-span-2" : "",
      6: columns >= 3 ? "lg:col-span-2" : "md:col-span-2",
      12: "col-span-full",
    }

    return spanClasses[colSpan as keyof typeof spanClasses] || ""
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>{config.title}</CardTitle>
        {config.description && <CardDescription>{config.description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div className={cn("grid gap-6", gridCols[columns])}>
              {config.fields.map((field) => (
                <div key={field.key} className={cn(getColSpanClass(field.colSpan))}>
                  <FormFieldRenderer field={field} control={form.control} />
                </div>
              ))}
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Mengirim..." : config.submitButtonText || "Kirim"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
