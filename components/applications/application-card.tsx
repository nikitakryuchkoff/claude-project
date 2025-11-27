"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight, FileText, Clock, User, AlertCircle, CheckCircle, Circle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type ApplicationStatus = "draft" | "revision" | "review" | "in_progress" | "submitted" | "registered"

interface Application {
  id: string
  productName: string
  productCode: string
  version: string
  reason: string
  reasonId: string
  status: ApplicationStatus
  createdAt: string
  updatedAt: string
  initiator: string
  executor: string | null
  sla: {
    takeInWork: { current: number; max: number; completed: boolean }
    complete: { current: number; max: number; completed: boolean }
  }
  revisionComment?: string
}

interface ApplicationCardProps {
  application: Application
}

const statusConfig: Record<ApplicationStatus, { label: string; color: string; icon: typeof Circle }> = {
  draft: { label: "Черновик", color: "bg-muted text-muted-foreground", icon: Circle },
  revision: { label: "На доработке", color: "bg-amber-500/20 text-amber-400", icon: AlertCircle },
  review: { label: "Проверка", color: "bg-blue-500/20 text-blue-400", icon: Clock },
  in_progress: { label: "В работе у юриста", color: "bg-orange-500/20 text-orange-400", icon: Clock },
  submitted: { label: "На регистрации", color: "bg-purple-500/20 text-purple-400", icon: Clock },
  registered: { label: "Зарегистрировано", color: "bg-green-500/20 text-green-400", icon: CheckCircle },
}

const statusOrder: ApplicationStatus[] = ["draft", "revision", "review", "in_progress", "submitted", "registered"]

export function ApplicationCard({ application }: ApplicationCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const config = statusConfig[application.status]
  const StatusIcon = config.icon

  const currentStatusIndex = statusOrder.indexOf(application.status)

  return (
    <div className="border border-border rounded-lg bg-card overflow-hidden">
      {/* Main row */}
      <div
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-accent/30 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {isExpanded ? (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
            <FileText className="h-5 w-5 text-muted-foreground" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-medium text-foreground">{application.id}</span>
              <Badge variant="outline" className="text-xs">
                {application.productCode}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5">{application.reason}</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* SLA indicator */}
          <div className="hidden md:flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>
                {application.sla.complete.current}/{application.sla.complete.max} рд
              </span>
            </div>
          </div>

          {/* Status badge */}
          <Badge className={`${config.color} gap-1`}>
            <StatusIcon className="h-3 w-3" />
            {config.label}
          </Badge>

          {/* Date */}
          <span className="text-xs text-muted-foreground hidden sm:block">{application.updatedAt}</span>
        </div>
      </div>

      {/* Expanded content */}
      {isExpanded && (
        <div className="border-t border-border p-4 space-y-4">
          {/* Status timeline */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Статус заявки</p>
            <StatusTimeline currentStatus={application.status} />
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Продукт</p>
              <p className="text-sm text-foreground">
                {application.productCode} {application.productName}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Версия</p>
              <p className="text-sm text-foreground">{application.version}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Дата создания</p>
              <p className="text-sm text-foreground">{application.createdAt}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Инициатор</p>
              <div className="flex items-center gap-1 text-sm text-foreground">
                <User className="h-3 w-3 text-muted-foreground" />
                {application.initiator}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Исполнитель</p>
              <div className="flex items-center gap-1 text-sm text-foreground">
                {application.executor ? (
                  <>
                    <User className="h-3 w-3 text-muted-foreground" />
                    {application.executor}
                  </>
                ) : (
                  <span className="text-muted-foreground">Не назначен</span>
                )}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Последнее обновление</p>
              <p className="text-sm text-foreground">{application.updatedAt}</p>
            </div>
          </div>

          {/* SLA details */}
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">SLA</p>
            <div className="flex gap-6">
              <SLAIndicator
                label="Взять в работу"
                current={application.sla.takeInWork.current}
                max={application.sla.takeInWork.max}
                completed={application.sla.takeInWork.completed}
              />
              <SLAIndicator
                label="Выполнить"
                current={application.sla.complete.current}
                max={application.sla.complete.max}
                completed={application.sla.complete.completed}
              />
            </div>
          </div>

          {/* Revision comment */}
          {application.revisionComment && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-md">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Комментарий к доработке</p>
                  <p className="text-sm text-muted-foreground mt-1">{application.revisionComment}</p>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <Button variant="outline" size="sm">
              Открыть заявку
            </Button>
            {application.status === "draft" && <Button size="sm">Отправить на проверку</Button>}
            {application.status === "revision" && <Button size="sm">Доработать и отправить</Button>}
          </div>
        </div>
      )}
    </div>
  )
}

function StatusTimeline({ currentStatus }: { currentStatus: ApplicationStatus }) {
  const statuses: { key: ApplicationStatus; label: string }[] = [
    { key: "draft", label: "Черновик" },
    { key: "review", label: "Проверка" },
    { key: "in_progress", label: "В работе" },
    { key: "submitted", label: "На регистрации" },
    { key: "registered", label: "Зарегистрировано" },
  ]

  const currentIndex = statuses.findIndex((s) => s.key === currentStatus)
  const isRevision = currentStatus === "revision"

  return (
    <div className="flex items-center gap-1">
      {statuses.map((status, index) => {
        const isPast = index < currentIndex
        const isCurrent = status.key === currentStatus || (isRevision && status.key === "draft")
        const isFuture = index > currentIndex

        return (
          <div key={status.key} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-3 h-3 rounded-full ${
                  isPast ? "bg-green-500" : isCurrent ? (isRevision ? "bg-amber-500" : "bg-primary") : "bg-muted"
                }`}
              />
              <span className={`text-xs mt-1 ${isCurrent ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                {isRevision && status.key === "draft" ? "Доработка" : status.label}
              </span>
            </div>
            {index < statuses.length - 1 && (
              <div className={`w-8 h-0.5 mx-1 ${isPast ? "bg-green-500" : "bg-muted"}`} />
            )}
          </div>
        )
      })}
    </div>
  )
}

interface SLAIndicatorProps {
  label: string
  current: number
  max: number
  completed: boolean
}

function SLAIndicator({ label, current, max, completed }: SLAIndicatorProps) {
  const percentage = (current / max) * 100
  const isOverdue = current >= max && !completed
  const isWarning = current >= max * 0.8 && !completed

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span
          className={`text-xs font-medium ${
            completed
              ? "text-green-500"
              : isOverdue
                ? "text-destructive"
                : isWarning
                  ? "text-amber-500"
                  : "text-foreground"
          }`}
        >
          {current}/{max} рд
        </span>
      </div>
      <div className="w-32 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${
            completed ? "bg-green-500" : isOverdue ? "bg-destructive" : isWarning ? "bg-amber-500" : "bg-primary"
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  )
}
