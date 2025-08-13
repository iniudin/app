/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import type { Control, FieldPath, FieldValues } from "react-hook-form"
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import type { FieldConfig } from "@/types/form-builder"
import { MultiSelect } from "./multi-select"
import { FileUpload } from "./file-upload"

interface FormFieldRendererProps<T extends FieldValues> {
  field: FieldConfig
  control: Control<T>
}

export function FormFieldRenderer<T extends FieldValues>({ field, control }: FormFieldRendererProps<T>) {
  const fieldName = field.key as FieldPath<T>

  const renderFieldInput = (onChange: (value: any) => void, value: any) => {
    switch (field.type) {
      case "text":
      case "email":
      case "password":
        return (
          <Input
            type={field.type}
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            {...("minLength" in field && { minLength: field.minLength })}
            {...("maxLength" in field && { maxLength: field.maxLength })}
          />
        )

      case "number":
        return (
          <Input
            type="number"
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) => onChange(e.target.value ? Number(e.target.value) : undefined)}
            {...("min" in field && { min: field.min })}
            {...("max" in field && { max: field.max })}
            {...("step" in field && { step: field.step })}
          />
        )

      case "textarea":
        return (
          <Textarea
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            {...("rows" in field && { rows: field.rows })}
            {...("minLength" in field && { minLength: field.minLength })}
            {...("maxLength" in field && { maxLength: field.maxLength })}
          />
        )

      case "select":
        if ("multiple" in field && field.multiple) {
          return <MultiSelect
            options={field.options}
            value={Array.isArray(value) ? value : []}
            onChange={onChange}
            placeholder={field.placeholder || "Pilih opsi"}
          />
        }

        return (
          <Select value={value || ""} onValueChange={onChange}>
            <SelectTrigger>
              <SelectValue placeholder={field.placeholder || "Pilih opsi"} />
            </SelectTrigger>
            <SelectContent>
              {field.options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )

      case "date":
        const dateField = field as any
        const variant = dateField.variant || "single"

        if (variant === "birthdate") {
          return (
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn("w-full justify-start text-left font-normal", !value && "text-muted-foreground")}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {value ? format(value, "dd/MM/yyyy") : field.placeholder || "Pilih tanggal lahir"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={value}
                  onSelect={onChange}
                  disabled={(date) => {
                    const today = new Date()
                    const minAge = new Date(today.getFullYear() - 100, today.getMonth(), today.getDate())
                    return date > today || date < minAge
                  }}
                  defaultMonth={value || new Date(2000, 0)}
                  captionLayout="dropdown"
                  autoFocus
                />
              </PopoverContent>
            </Popover>
          )
        }

        if (variant === "range") {
          return (
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn("w-full justify-start text-left font-normal", !value && "text-muted-foreground")}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {value?.from ? (
                    value.to ? (
                      <>
                        {format(value.from, "dd/MM/yyyy")} - {format(value.to, "dd/MM/yyyy")}
                      </>
                    ) : (
                      format(value.from, "dd/MM/yyyy")
                    )
                  ) : (
                    field.placeholder || "Pilih rentang tanggal"
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="range"
                  selected={value}
                  onSelect={onChange}
                  disabled={(date) => {
                    if ("minDate" in field && field.minDate && date < new Date(field.minDate)) {
                      return true
                    }
                    if ("maxDate" in field && field.maxDate && date > new Date(field.maxDate)) {
                      return true
                    }
                    return false
                  }}
                  numberOfMonths={2}
                  autoFocus
                />
              </PopoverContent>
            </Popover>
          )
        }

        // Default single date picker
        return (
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn("w-full justify-start text-left font-normal", !value && "text-muted-foreground")}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {value ? format(value, "dd/MM/yyyy") : field.placeholder || "Pilih tanggal"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={value}
                onSelect={onChange}
                disabled={(date) => {
                  if ("minDate" in field && field.minDate && date < new Date(field.minDate)) {
                    return true
                  }
                  if ("maxDate" in field && field.maxDate && date > new Date(field.maxDate)) {
                    return true
                  }
                  return false
                }}
                autoFocus
              />
            </PopoverContent>
          </Popover>
        )

      case "checkbox":
        return (
          <div className="flex items-center space-x-2">
            <Checkbox id={field.key} checked={value || false} onCheckedChange={onChange} />
            <Label
              htmlFor={field.key}
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {field.label}
            </Label>
          </div>
        )

      case "radio":
        return (
          <RadioGroup value={value} onValueChange={onChange}>
            {field.options.map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <RadioGroupItem value={option.value} id={`${field.key}-${option.value}`} />
                <Label htmlFor={`${field.key}-${option.value}`}>{option.label}</Label>
              </div>
            ))}
          </RadioGroup>
        )

      case "file": // Added file upload case
        return (
          <FileUpload
            value={value}
            onChange={onChange}
            accept={"accept" in field ? field.accept : undefined}
            multiple={"multiple" in field ? field.multiple : false}
            maxSize={"maxSize" in field ? field.maxSize : 10}
            maxFiles={"maxFiles" in field ? field.maxFiles : 5}
            placeholder={field.placeholder}
          />
        )

      default:
        return <Input placeholder={field.placeholder} value={value || ""} onChange={(e) => onChange(e.target.value)} />
    }
  }

  return (
    <FormField
      control={control}
      name={fieldName}
      render={({ field: formField }) => (
        <FormItem>
          {field.type !== "checkbox" && (
            <FormLabel>
              {field.label}
              {field.required && <span className="text-destructive ml-1">*</span>}
            </FormLabel>
          )}
          <FormControl>{renderFieldInput(formField.onChange, formField.value)}</FormControl>
          {field.description && <FormDescription>{field.description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
