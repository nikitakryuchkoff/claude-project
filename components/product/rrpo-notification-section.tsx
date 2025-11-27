"use client"

import { useState } from "react"
import { ChevronDown, Plus, FileText, CheckCircle, ExternalLink } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface RRPONotificationSectionProps {
  onCreateApplication: () => void
}

interface Application {
  id: string
  reason: string
  status: "draft" | "revision" | "review" | "in_progress" | "submitted" | "registered"
  createdAt: string
}

const statusConfig = {
  draft: { label: "Черновик", color: "bg-muted text-muted-foreground" },
  revision: { label: "На доработке", color: "bg-amber-500/20 text-amber-400" },
  review: { label: "На проверке", color: "bg-blue-500/20 text-blue-400" },
  in_progress: { label: "В работе", color: "bg-orange-500/20 text-orange-400" },
  submitted: { label: "На регистрации", color: "bg-purple-500/20 text-purple-400" },
  registered: { label: "Зарегистрировано", color: "bg-green-500/20 text-green-400" },
}

export function RRPONotificationSection({ onCreateApplication }: RRPONotificationSectionProps) {
  const [isOpen, setIsOpen] = useState(false)

  // Mock applications data
  const applications: Application[] = [
    {
      id: "REQ-2024-001",
      reason: "Наименование продукта",
      status: "registered",
      createdAt: "2024-01-15",
    },
    {
      id: "REQ-2024-002",
      reason: "ИИ-составляющая в продукте",
      status: "in_progress",
      createdAt: "2024-02-20",
    },
  ]

  return (
    <div className="border border-border rounded-lg bg-card overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-accent/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="font-medium text-foreground">Уведомление об изменениях ПО в РРПО</span>
          {applications.length > 0 && (
            <Badge variant="secondary" className="text-xs">
              {applications.length} заявок
            </Badge>
          )}
        </div>
        <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="border-t border-border">
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Статус регистрации в РРПО</p>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm font-medium text-foreground">Зарегистрировано</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link href="/applications">
                  <Button variant="outline" size="sm">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Все заявки
                  </Button>
                </Link>
                <Button onClick={onCreateApplication} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Создать заявку
                </Button>
              </div>
            </div>

            {applications.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">История заявок</p>
                <div className="space-y-2">
                  {applications.map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between p-3 bg-accent/30 rounded-md hover:bg-accent/50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium text-foreground">{app.id}</p>
                          <p className="text-xs text-muted-foreground">{app.reason}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground">{app.createdAt}</span>
                        <Badge className={statusConfig[app.status].color}>{statusConfig[app.status].label}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
