"use client"

import { useState } from "react"
import { X, Info, ChevronRight, Upload, Download, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface RRPONotificationModalProps {
  isOpen: boolean
  onClose: () => void
  productName: string
  productCode: string
}

const notificationGrounds = [
  {
    id: "product_name",
    label: "Наименование продукта",
    description:
      "Изменение основного названия продукта и/или изменение предыдущих и (или) альтернативных названий продукта",
  },
  {
    id: "rospatent",
    label: "Регистрация в Роспатенте",
    description: "Добавление в реестровую запись в РРПО сведений о государственной регистрации продукта в Роспатенте",
  },
  {
    id: "docs_site",
    label: "Адрес сайта Общества с документацией",
    description: "Изменение электронного адреса сайта Общества, на котором размещена документация продукта",
  },
  {
    id: "price_site",
    label: "Адрес сайта Общества с ценами",
    description:
      "Изменение электронного адреса сайта Общества, на котором размещена информация о стоимости использования продукта",
  },
  {
    id: "lifecycle",
    label: "Сведения о жизненном цикле продукта",
    description: "Изменение сведений о персонале, задействованном в процессе поддержания жизненного цикла продукта",
  },
  {
    id: "technical_storage",
    label: "Технические средства хранения и компиляции",
    description: "Изменение сведений о технических средствах хранения исходного и объектного кода",
  },
  {
    id: "license_keys",
    label: "Лицензионные ключи для продукта",
    description: "Изменение сведений о технических средствах для управления лицензионными ключами",
  },
  {
    id: "ai_component",
    label: "ИИ-составляющая в продукте",
    description: "Добавление в продукт функционала, относящего продукт к сфере искусственного интеллекта",
  },
  {
    id: "foreign_analog",
    label: "Иностранный аналог",
    description: "Добавление информации об иностранном аналоге, с которым может конкурировать продукт",
  },
  {
    id: "new_owner",
    label: "Новый правообладатель продукта",
    description: "Изменение сведений о правообладателе продукта при отчуждении исключительных прав",
  },
  {
    id: "codes_classes",
    label: "Коды и классы продукта",
    description: "Изменение сведений об основном и/или дополнительных кодах и классах продукта",
  },
  {
    id: "required_software",
    label: "Необходимое ПО в технологическом стеке",
    description: "Изменение сведений о технологическом стеке продукта (внешние зависимости)",
  },
  {
    id: "module",
    label: "Модуль продукта",
    description: "Добавление в продукт другого продукта, зарегистрированного в РРПО",
  },
  {
    id: "algorithms_fund",
    label: "Регистрация в национальном фонде алгоритмов",
    description: "Добавление сведений о включении продукта в национальный фонд алгоритмов",
  },
  {
    id: "payments_revenue",
    label: "Выплаты и выручка по продукту",
    description: "Сведения о суммах выручки от реализации лицензий и выплат иностранным поставщикам",
  },
  {
    id: "russian_os",
    label: "Совместимость с российской ОС",
    description: "Добавление сведений о совместимости продукта с российской операционной системой",
  },
]

export function RRPONotificationModal({ isOpen, onClose, productName, productCode }: RRPONotificationModalProps) {
  const [step, setStep] = useState<"select" | "form">("select")
  const [selectedGround, setSelectedGround] = useState<string | null>(null)

  if (!isOpen) return null

  const handleSelectGround = (groundId: string) => {
    setSelectedGround(groundId)
    setStep("form")
  }

  const handleBack = () => {
    setStep("select")
    setSelectedGround(null)
  }

  const handleClose = () => {
    setStep("select")
    setSelectedGround(null)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              {step === "select" ? "Создание заявки на уведомление Минцифры" : "Заполнение данных"}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {productCode} {productName}
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={handleClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {step === "select" ? (
            <GroundSelection grounds={notificationGrounds} onSelect={handleSelectGround} />
          ) : (
            <GroundForm ground={notificationGrounds.find((g) => g.id === selectedGround)!} onBack={handleBack} />
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border flex justify-between">
          {step === "form" && (
            <Button variant="outline" onClick={handleBack}>
              Назад
            </Button>
          )}
          <div className="flex gap-2 ml-auto">
            <Button variant="outline" onClick={handleClose}>
              Отмена
            </Button>
            {step === "form" && (
              <>
                <Button variant="secondary">Сохранить черновик</Button>
                <Button>Отправить на проверку</Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

interface GroundSelectionProps {
  grounds: typeof notificationGrounds
  onSelect: (id: string) => void
}

function GroundSelection({ grounds, onSelect }: GroundSelectionProps) {
  const [hoveredGround, setHoveredGround] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded-md">
        <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-sm text-foreground">
          <strong>Правило:</strong> одно изменение = одна заявка. При выборе одного основания выбор других блокируется.
        </p>
      </div>

      <p className="text-sm font-medium text-foreground">Выберите основание для уведомления:</p>

      <div className="space-y-2">
        {grounds.map((ground) => (
          <button
            key={ground.id}
            onClick={() => onSelect(ground.id)}
            onMouseEnter={() => setHoveredGround(ground.id)}
            onMouseLeave={() => setHoveredGround(null)}
            className="w-full flex items-center justify-between p-3 text-left border border-border rounded-md hover:bg-accent/50 hover:border-accent transition-colors group"
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{ground.label}</p>
              {hoveredGround === ground.id && (
                <p className="text-xs text-muted-foreground mt-1">{ground.description}</p>
              )}
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          </button>
        ))}
      </div>
    </div>
  )
}

interface GroundFormProps {
  ground: (typeof notificationGrounds)[0]
  onBack: () => void
}

function GroundForm({ ground }: GroundFormProps) {
  const [files, setFiles] = useState<File[]>([])

  // Render different form based on ground type
  const renderFormFields = () => {
    switch (ground.id) {
      case "product_name":
        return <ProductNameForm />
      case "rospatent":
        return <RospatentForm />
      case "ai_component":
        return <AIComponentForm />
      default:
        return <GenericForm ground={ground} />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 p-3 bg-accent/30 rounded-md">
        <Info className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-foreground">{ground.label}</p>
          <p className="text-xs text-muted-foreground mt-1">{ground.description}</p>
        </div>
      </div>

      {renderFormFields()}
    </div>
  )
}

function ProductNameForm() {
  const [hasMainNameChange, setHasMainNameChange] = useState<boolean | null>(null)
  const [hasAltNameChange, setHasAltNameChange] = useState<boolean | null>(null)

  return (
    <div className="space-y-6">
      {/* Main name change */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-foreground">Основное наименование продукта</p>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="mainName"
              checked={hasMainNameChange === false}
              onChange={() => setHasMainNameChange(false)}
              className="w-4 h-4"
            />
            <span className="text-sm text-foreground">НЕТ</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="mainName"
              checked={hasMainNameChange === true}
              onChange={() => setHasMainNameChange(true)}
              className="w-4 h-4"
            />
            <span className="text-sm text-foreground">ДА</span>
          </label>
        </div>

        {hasMainNameChange && (
          <div className="space-y-4 pl-6 border-l-2 border-border">
            <div>
              <label className="text-sm text-muted-foreground">Новое основное наименование продукта *</label>
              <input
                type="text"
                className="mt-1 w-full px-3 py-2 bg-background border border-input rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Введите наименование"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Приказ о смене наименования *</label>
              <div className="mt-1 flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Загрузить PDF/JPEG
                </Button>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Скачать форму
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Alternative name change */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-foreground">Альтернативное наименование продукта</p>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="altName"
              checked={hasAltNameChange === false}
              onChange={() => setHasAltNameChange(false)}
              className="w-4 h-4"
            />
            <span className="text-sm text-foreground">НЕТ</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="altName"
              checked={hasAltNameChange === true}
              onChange={() => setHasAltNameChange(true)}
              className="w-4 h-4"
            />
            <span className="text-sm text-foreground">ДА</span>
          </label>
        </div>

        {hasAltNameChange && (
          <div className="space-y-4 pl-6 border-l-2 border-border">
            <div>
              <label className="text-sm text-muted-foreground">Альтернативное наименование продукта *</label>
              <input
                type="text"
                className="mt-1 w-full px-3 py-2 bg-background border border-input rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Введите наименование"
              />
              <Button variant="ghost" size="sm" className="mt-2">
                + Добавить ещё
              </Button>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Приказ по альтернативному наименованию *</label>
              <div className="mt-1 flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Загрузить PDF/JPEG
                </Button>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Скачать форму
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Optional additional documents */}
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">Иные документы (опционально)</p>
        <Button variant="outline" size="sm">
          <Upload className="h-4 w-4 mr-2" />
          Загрузить дополнительные документы
        </Button>
        <p className="text-xs text-muted-foreground">Форматы: doc, pdf, jpeg, msg, zip</p>
      </div>
    </div>
  )
}

function RospatentForm() {
  const [hasRegistration, setHasRegistration] = useState<boolean | null>(null)

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm font-medium text-foreground">Свидетельство о регистрации продукта в Роспатенте</p>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="rospatent"
              checked={hasRegistration === false}
              onChange={() => setHasRegistration(false)}
              className="w-4 h-4"
            />
            <span className="text-sm text-foreground">НЕТ</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="rospatent"
              checked={hasRegistration === true}
              onChange={() => setHasRegistration(true)}
              className="w-4 h-4"
            />
            <span className="text-sm text-foreground">ДА</span>
          </label>
        </div>

        {hasRegistration === false && (
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-md">
            <p className="text-sm text-foreground">
              Для уведомления об этом основании необходимо сначала зарегистрировать продукт в Роспатенте.
            </p>
            <Button variant="link" className="p-0 h-auto mt-2 text-primary">
              Перейти к инструкции
            </Button>
          </div>
        )}

        {hasRegistration && (
          <div className="space-y-4 pl-6 border-l-2 border-border">
            <div>
              <label className="text-sm text-muted-foreground">Свидетельство Роспатента *</label>
              <div className="mt-1">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Загрузить PDF/JPEG
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function AIComponentForm() {
  const [hasTechStackCheck, setHasTechStackCheck] = useState<boolean | null>(null)

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm font-medium text-foreground">Сведения о проверке юристами технологического стека</p>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="techStack"
              checked={hasTechStackCheck === false}
              onChange={() => setHasTechStackCheck(false)}
              className="w-4 h-4"
            />
            <span className="text-sm text-foreground">НЕТ</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="techStack"
              checked={hasTechStackCheck === true}
              onChange={() => setHasTechStackCheck(true)}
              className="w-4 h-4"
            />
            <span className="text-sm text-foreground">ДА</span>
          </label>
        </div>

        {hasTechStackCheck === false && (
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-md">
            <p className="text-sm text-foreground">
              Требуется выполнить правовой анализ стороннего ПО в составе Продукта и системных требованиях к Продукту.
            </p>
            <div className="flex gap-2 mt-3">
              <Button variant="outline" size="sm">
                Продолжить в режиме черновика
              </Button>
              <Button variant="link" size="sm" className="text-primary">
                Перейти к инструкции
              </Button>
            </div>
          </div>
        )}

        {hasTechStackCheck && (
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground">Ссылка на заявку проверки тех. стека *</label>
              <input
                type="url"
                className="mt-1 w-full px-3 py-2 bg-background border border-input rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="https://..."
              />
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Обоснование отнесения ПО к сфере ИИ *</label>
              <div className="mt-1 flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Загрузить DOCX
                </Button>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Скачать форму
                </Button>
              </div>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Документация по продукту *</label>
              <input
                type="url"
                className="mt-1 w-full px-3 py-2 bg-background border border-input rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="https://sbertech.ru/documents/..."
              />
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Проверочный экземпляр программы *</label>
              <input
                type="url"
                className="mt-1 w-full px-3 py-2 bg-background border border-input rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="https://client.sbertech.ru/..."
              />
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Описание архитектуры продукта *</label>
              <div className="mt-1">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Загрузить PDF/JPEG/ZIP
                </Button>
              </div>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Сведения о стороннем ПО для реализации ИИ *</label>
              <div className="mt-1 flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Загрузить XLS/XLSX
                </Button>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Скачать форму
                </Button>
              </div>
            </div>

            <div>
              <label className="text-sm text-muted-foreground">Сведения о технических средствах *</label>
              <div className="mt-1 flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Загрузить DOCX
                </Button>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Скачать форму
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">Иные документы (опционально)</p>
        <Button variant="outline" size="sm">
          <Upload className="h-4 w-4 mr-2" />
          Загрузить дополнительные документы
        </Button>
      </div>
    </div>
  )
}

function GenericForm({ ground }: { ground: (typeof notificationGrounds)[0] }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm text-muted-foreground">Актуализированные сведения *</label>
        <input
          type="text"
          className="mt-1 w-full px-3 py-2 bg-background border border-input rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="Введите данные или ссылку"
        />
      </div>

      <div>
        <label className="text-sm text-muted-foreground">Подтверждающие документы *</label>
        <div className="mt-1">
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Загрузить файлы
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-1">Форматы: doc, pdf, jpeg, msg, zip</p>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">Иные документы (опционально)</p>
        <Button variant="outline" size="sm">
          <Upload className="h-4 w-4 mr-2" />
          Загрузить дополнительные документы
        </Button>
      </div>
    </div>
  )
}
