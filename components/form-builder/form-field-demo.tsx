"use client"

import { useState } from "react"
import { DynamicForm } from "./dynamic-form"
import type { FormConfig, FormValues } from "@/types/form-builder"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const sampleFormConfigs: FormConfig[] = [
  {
    id: "form-upload-dokumen",
    title: "Form Upload Dokumen",
    description: "Upload dokumen dan file dengan validasi lengkap",
    columns: 2,
    fields: [
      {
        key: "applicantName",
        type: "text",
        label: "Nama Pemohon",
        required: true,
        colSpan: 1,
      },
      {
        key: "email",
        type: "email",
        label: "Email",
        required: true,
        colSpan: 1,
      },
      {
        key: "profilePhoto",
        type: "file",
        label: "Foto Profil",
        required: true,
        accept: "image/*",
        multiple: false,
        maxSize: 5,
        placeholder: "Upload foto profil (JPG, PNG, maksimal 5MB)",
        colSpan: 2,
      },
      {
        key: "documents",
        type: "file",
        label: "Dokumen Pendukung",
        required: true,
        accept: ".pdf,.doc,.docx",
        multiple: true,
        maxSize: 10,
        maxFiles: 3,
        placeholder: "Upload dokumen (PDF, DOC, DOCX, maksimal 10MB per file)",
        colSpan: 2,
      },
      {
        key: "portfolio",
        type: "file",
        label: "Portfolio (Opsional)",
        required: false,
        accept: "image/*,.pdf",
        multiple: true,
        maxSize: 20,
        maxFiles: 5,
        placeholder: "Upload portfolio (gambar atau PDF, maksimal 20MB per file)",
        colSpan: 2,
      },
      {
        key: "description",
        type: "textarea",
        label: "Deskripsi",
        placeholder: "Jelaskan dokumen yang Anda upload...",
        required: false,
        rows: 3,
        colSpan: 2,
      },
      {
        key: "agreement",
        type: "checkbox",
        label: "Saya menyetujui syarat dan ketentuan",
        required: true,
        colSpan: 2,
      },
    ],
    submitButtonText: "Submit Dokumen",
  },
  {
    id: "form-contact",
    title: "Form Kontak",
    description: "Hubungi kami melalui form ini",
    columns: 2,
    fields: [
      {
        key: "name",
        type: "text",
        label: "Nama Lengkap",
        placeholder: "Masukkan nama lengkap",
        required: true,
        minLength: 2,
        maxLength: 50,
        colSpan: 1,
      },
      {
        key: "email",
        type: "email",
        label: "Email",
        placeholder: "nama@email.com",
        required: true,
        colSpan: 1,
      },
      {
        key: "phone",
        type: "phone",
        label: "Nomor Telepon",
        placeholder: "08xxxxxxxxxx",
        required: true,
        colSpan: 1,
      },
      {
        key: "birthDate",
        type: "date",
        label: "Tanggal Lahir",
        required: false,
        colSpan: 1,
        variant: "birthdate",
      },
      {
        key: "subject",
        type: "select",
        label: "Subjek",
        required: true,
        colSpan: 2,
        options: [
          { value: "general", label: "Pertanyaan Umum" },
          { value: "support", label: "Dukungan Teknis" },
          { value: "sales", label: "Penjualan" },
          { value: "feedback", label: "Feedback" },
        ],
      },
      {
        key: "message",
        type: "textarea",
        label: "Pesan",
        placeholder: "Tulis pesan Anda di sini...",
        required: true,
        rows: 4,
        minLength: 10,
        maxLength: 500,
        colSpan: 2,
      },
      {
        key: "newsletter",
        type: "checkbox",
        label: "Berlangganan newsletter",
        required: false,
        colSpan: 2,
      },
    ],
    submitButtonText: "Kirim Pesan",
  },
  {
    id: "form-event",
    title: "Form Registrasi Event",
    description: "Daftar untuk mengikuti event kami",
    columns: 3,
    fields: [
      {
        key: "fullName",
        type: "text",
        label: "Nama Lengkap",
        required: true,
        minLength: 3,
        colSpan: 2,
      },
      {
        key: "email",
        type: "email",
        label: "Email",
        required: true,
        colSpan: 1,
      },
      {
        key: "age",
        type: "number",
        label: "Umur",
        required: true,
        min: 16,
        max: 100,
        colSpan: 1,
      },
      {
        key: "eventDate",
        type: "date",
        label: "Tanggal Event Pilihan",
        required: true,
        colSpan: 2,
        variant: "single",
        minDate: new Date().toISOString().split("T")[0],
      },
      {
        key: "experience",
        type: "radio",
        label: "Tingkat Pengalaman",
        required: true,
        colSpan: 3,
        options: [
          { value: "beginner", label: "Pemula" },
          { value: "intermediate", label: "Menengah" },
          { value: "advanced", label: "Lanjutan" },
        ],
      },
      {
        key: "interests",
        type: "select",
        label: "Minat",
        required: true,
        multiple: true,
        colSpan: 3,
        options: [
          { value: "frontend", label: "Frontend Development" },
          { value: "backend", label: "Backend Development" },
          { value: "mobile", label: "Mobile Development" },
          { value: "devops", label: "DevOps" },
          { value: "design", label: "UI/UX Design" },
          { value: "ai", label: "Artificial Intelligence" },
          { value: "blockchain", label: "Blockchain" },
        ],
      },
      {
        key: "dietary",
        type: "textarea",
        label: "Kebutuhan Dietary (Opsional)",
        placeholder: "Sebutkan jika ada alergi makanan atau kebutuhan khusus",
        required: false,
        rows: 3,
        colSpan: 3,
      },
    ],
    submitButtonText: "Daftar Event",
  },
  {
    id: "form-hotel",
    title: "Form Booking Hotel",
    description: "Pesan kamar hotel dengan mudah",
    columns: 2,
    fields: [
      {
        key: "guestName",
        type: "text",
        label: "Nama Tamu",
        required: true,
        colSpan: 1,
      },
      {
        key: "email",
        type: "email",
        label: "Email",
        required: true,
        colSpan: 1,
      },
      {
        key: "checkInOut",
        type: "date",
        label: "Tanggal Check-in & Check-out",
        required: true,
        variant: "range",
        colSpan: 2,
        minDate: new Date().toISOString().split("T")[0],
      },
      {
        key: "roomType",
        type: "select",
        label: "Tipe Kamar",
        required: true,
        colSpan: 1,
        options: [
          { value: "standard", label: "Standard Room" },
          { value: "deluxe", label: "Deluxe Room" },
          { value: "suite", label: "Suite" },
          { value: "presidential", label: "Presidential Suite" },
        ],
      },
      {
        key: "guests",
        type: "number",
        label: "Jumlah Tamu",
        required: true,
        min: 1,
        max: 10,
        colSpan: 1,
      },
      {
        key: "amenities",
        type: "select",
        label: "Fasilitas Tambahan",
        required: false,
        multiple: true,
        colSpan: 2,
        options: [
          { value: "breakfast", label: "Sarapan" },
          { value: "wifi", label: "WiFi Premium" },
          { value: "spa", label: "Akses Spa" },
          { value: "gym", label: "Akses Gym" },
          { value: "pool", label: "Akses Kolam Renang" },
          { value: "parking", label: "Parkir Valet" },
        ],
      },
      {
        key: "specialRequests",
        type: "textarea",
        label: "Permintaan Khusus",
        placeholder: "Contoh: kamar lantai tinggi, tempat tidur twin, dll.",
        required: false,
        rows: 3,
        colSpan: 2,
      },
      {
        key: "newsletter",
        type: "checkbox",
        label: "Saya ingin menerima penawaran khusus via email",
        required: false,
        colSpan: 2,
      },
    ],
    submitButtonText: "Pesan Sekarang",
  },
]

const nestedFormConfig: FormConfig = {
  id: "form-profile",
  title: "User Profile",
  description: "Form dengan nested fields dan default values",
  columns: 2,
  fields: [
    {
      key: "user.name",
      type: "text",
      label: "Nama Lengkap",
      required: true,
      colSpan: 1,
    },
    {
      key: "user.email",
      type: "email",
      label: "Email",
      required: true,
      colSpan: 1,
    },
    {
      key: "user.avatar",
      type: "text",
      label: "URL Avatar",
      placeholder: "https://example.com/avatar.jpg",
      required: false,
      colSpan: 2,
    },
    {
      key: "user.bio",
      type: "textarea",
      label: "Bio",
      placeholder: "Ceritakan tentang diri Anda...",
      required: false,
      rows: 3,
      colSpan: 2,
    },
    {
      key: "user.birthDate",
      type: "date",
      label: "Tanggal Lahir",
      variant: "birthdate",
      required: false,
      colSpan: 1,
    },
    {
      key: "school.name",
      type: "text",
      label: "Nama Sekolah/Universitas",
      required: false,
      colSpan: 1,
    },
    {
      key: "school.id",
      type: "text",
      label: "ID Sekolah",
      placeholder: "Contoh: UI, ITB, UGM",
      required: false,
      colSpan: 1,
    },
    {
      key: "school.graduationYear",
      type: "number",
      label: "Tahun Lulus",
      min: 1990,
      max: 2030,
      required: false,
      colSpan: 1,
    },
    {
      key: "preferences.skills",
      type: "select",
      label: "Keahlian",
      multiple: true,
      required: false,
      colSpan: 2,
      options: [
        { value: "javascript", label: "JavaScript" },
        { value: "typescript", label: "TypeScript" },
        { value: "react", label: "React" },
        { value: "nextjs", label: "Next.js" },
        { value: "nodejs", label: "Node.js" },
        { value: "python", label: "Python" },
      ],
    },
    {
      key: "preferences.theme",
      type: "radio",
      label: "Tema Favorit",
      required: false,
      colSpan: 2,
      options: [
        { value: "light", label: "Light Mode" },
        { value: "dark", label: "Dark Mode" },
        { value: "system", label: "System" },
      ],
    },
  ],
  submitButtonText: "Simpan Profile",
}

const sampleDefaultValues = {
  user: {
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://github.com/shadcn.png",
    bio: "Full-stack developer dengan pengalaman 5+ tahun dalam React dan Node.js",
    birthDate: "1990-05-15",
  },
  school: {
    name: "Universitas Indonesia",
    id: "UI",
    graduationYear: 2015,
  },
  preferences: {
    skills: ["javascript", "typescript", "react", "nextjs"],
    theme: "dark",
  },
}

export function FormBuilderDemo() {
  const [selectedForm, setSelectedForm] = useState<FormConfig | null>(null)
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("create")

  const handleFormSubmit = async (data: FormValues) => {
    setIsLoading(true)

    // Simulasi API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setSubmittedData(data)
    setIsLoading(false)

    console.log("Form submitted:", data)
  }

  const resetDemo = () => {
    setSelectedForm(null)
    setSubmittedData(null)
    setActiveTab("create")
  }

  if (submittedData) {
    return (
      <div className="space-y-6">
        <Card className="w-full max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-green-600">Form Berhasil Dikirim!</CardTitle>
            <CardDescription>Data yang dikirim telah diterima dengan baik</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <h4 className="font-medium">Data yang dikirim:</h4>
              <div className="bg-muted p-4 rounded-lg">
                <pre className="text-sm overflow-auto">{JSON.stringify(submittedData, null, 2)}</pre>
              </div>
            </div>
            <Button onClick={resetDemo} className="mt-4">
              Coba Form Lain
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (selectedForm) {
    if (selectedForm.title === "User Profile") {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                Preview Form - Nested Fields
                <Badge variant="secondary">NEW</Badge>
              </h2>
              <p className="text-muted-foreground">Form dengan nested fields dan default values support</p>
            </div>
            <Button variant="outline" onClick={() => setSelectedForm(null)}>
              ← Kembali
            </Button>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="create">Create New Profile</TabsTrigger>
              <TabsTrigger value="edit">Edit Existing Profile</TabsTrigger>
            </TabsList>

            <TabsContent value="create">
              <DynamicForm config={selectedForm} onSubmit={handleFormSubmit} isLoading={isLoading} />
            </TabsContent>

            <TabsContent value="edit">
              <DynamicForm
                config={selectedForm}
                onSubmit={handleFormSubmit}
                isLoading={isLoading}
                defaultValues={sampleDefaultValues}
              />
            </TabsContent>
          </Tabs>
        </div>
      )
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Preview Form</h2>
            <p className="text-muted-foreground">Form ini dibuat secara dinamis dengan type safety penuh</p>
          </div>
          <Button variant="outline" onClick={() => setSelectedForm(null)}>
            ← Kembali
          </Button>
        </div>

        <DynamicForm config={selectedForm} onSubmit={handleFormSubmit} isLoading={isLoading} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Type-Safe Form Builder</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Sistem form builder yang menggunakan TypeScript untuk type safety penuh, dengan validasi otomatis menggunakan
          Zod dan komponen shadcn/ui
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...sampleFormConfigs, nestedFormConfig].map((config, index) => (
          <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {config.title}
                    {config.title === "User Profile" && <Badge variant="secondary">NEW</Badge>}
                  </CardTitle>
                  <CardDescription className="mt-1">{config.description}</CardDescription>
                </div>
                <div className="flex flex-col gap-1">
                  <Badge variant="secondary">{config.fields.length} fields</Badge>
                  <Badge variant="outline">{config.columns || 1} columns</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium mb-2">Field Types:</h4>
                  <div className="flex flex-wrap gap-1">
                    {Array.from(new Set(config.fields.map((f) => f.type))).map((type) => (
                      <Badge key={type} variant="outline" className="text-xs">
                        {type}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button onClick={() => setSelectedForm(config)} className="w-full">
                  Preview Form
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
