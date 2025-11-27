"use client"

import { useState } from "react"
import { ArrowLeft, Search, Plus } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ApplicationCard } from "./application-card"

const statusOptions = [
  { value: "all", label: "Все статусы" },
  { value: "draft", label: "Черновик" },
  { value: "revision", label: "На доработке" },
  { value: "review", label: "Проверка" },
  { value: "in_progress", label: "В работе у юриста" },
  { value: "submitted", label: "На регистрации" },
  { value: "registered", label: "Зарегистрировано" },
]

const mockApplications = [
  {
    id: "REQ-2024-001",
    productName: "Platform V Archiving",
    productCode: "ARC",
    version: "3.0.0",
    reason: "Наименование продукта",
    reasonId: "product_name",
    status: "registered" as const,
    createdAt: "2024-01-15",
    updatedAt: "2024-02-20",
    initiator: "Иванов И.И.",
    executor: "Петров П.П.",
    sla: {
      takeInWork: { current: 1, max: 2, completed: true },
      complete: { current: 5, max: 5, completed: true },
    },
  },
  {
    id: "REQ-2024-002",
    productName: "Platform V Archiving",
    productCode: "ARC",
    version: "3.0.0",
    reason: "ИИ-составляющая в продукте",
    reasonId: "ai_component",
    status: "in_progress" as const,
    createdAt: "2024-02-20",
    updatedAt: "2024-02-25",
    initiator: "Иванов И.И.",
    executor: "Сидоров С.С.",
    sla: {
      takeInWork: { current: 1, max: 2, completed: true },
      complete: { current: 3, max: 5, completed: false },
    },
  },
  {
    id: "REQ-2024-003",
    productName: "Platform V Works::Wiki",
    productCode: "WKI",
    version: "2.1.0",
    reason: "Регистрация в Роспатенте",
    reasonId: "rospatent",
    status: "submitted" as const,
    createdAt: "2024-02-18",
    updatedAt: "2024-02-22",
    initiator: "Козлов К.К.",
    executor: "Петров П.П.",
    sla: {
      takeInWork: { current: 2, max: 2, completed: true },
      complete: { current: 25, max: 50, completed: false },
    },
  },
  {
    id: "REQ-2024-004",
    productName: "Platform V CI/CD",
    productCode: "CCD",
    version: "1.5.0",
    reason: "Коды и классы продукта",
    reasonId: "codes_classes",
    status: "revision" as const,
    createdAt: "2024-02-22",
    updatedAt: "2024-02-24",
    initiator: "Новиков Н.Н.",
    executor: null,
    sla: {
      takeInWork: { current: 2, max: 2, completed: false },
      complete: { current: 0, max: 5, completed: false },
    },
    revisionComment: "Необходимо дополнить документацию по продукту",
  },
  {
    id: "REQ-2024-005",
    productName: "Platform V Archiving",
    productCode: "ARC",
    version: "3.0.0",
    reason: "Выплаты и выручка",
    reasonId: "payments_revenue",
    status: "draft" as const,
    createdAt: "2024-02-25",
    updatedAt: "2024-02-25",
    initiator: "Иванов И.И.",
    executor: null,
    sla: {
      takeInWork: { current: 0, max: 2, completed: false },
      complete: { current: 0, max: 5, completed: false },
    },
  },
]

export function ApplicationsList() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredApplications = mockApplications.filter((app) => {
    const matchesSearch =
      app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.reason.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus = statusFilter === "all" || app.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const statusCounts = mockApplications.reduce(
    (acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Заявки на регистрацию изменений в РРПО</h1>
            <p className="text-sm text-muted-foreground mt-1">Управление заявками на уведомление Минцифры</p>
          </div>
        </div>
        <Link href="/">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Создать заявку
          </Button>
        </Link>
      </div>

      {/* Status summary */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {statusOptions.map((option) => (
          <Button
            key={option.value}
            variant={statusFilter === option.value ? "default" : "outline"}
            size="sm"
            onClick={() => setStatusFilter(option.value)}
            className="gap-2"
          >
            {option.label}
            {option.value !== "all" && statusCounts[option.value] && (
              <Badge variant="secondary" className="ml-1">
                {statusCounts[option.value]}
              </Badge>
            )}
          </Button>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Поиск по номеру, продукту или основанию..."
          className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Applications list */}
      <div className="space-y-4">
        {filteredApplications.map((app) => (
          <ApplicationCard key={app.id} application={app} />
        ))}

        {filteredApplications.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">Заявки не найдены</div>
        )}
      </div>
    </div>
  )
}
