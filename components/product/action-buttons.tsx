"use client"

import { Button } from "@/components/ui/button"

interface ActionButtonsProps {
  isRegisteredInRRPO: boolean
  isRegisteredInRospatent: boolean
  onRRPONotification: () => void
}

export function ActionButtons({ isRegisteredInRRPO, isRegisteredInRospatent, onRRPONotification }: ActionButtonsProps) {
  // Buttons should be disabled if already registered
  const isRospatentDisabled = isRegisteredInRospatent
  const isRRPODisabled = isRegisteredInRRPO

  return (
    <div className="space-y-3">
      <Button variant="secondary" className="w-full justify-center" disabled={isRRPODisabled}>
        Регистрация РРПО
      </Button>

      <Button variant="secondary" className="w-full justify-center" disabled={isRospatentDisabled}>
        Регистрация в Роспатенте
      </Button>

      <Button variant="secondary" className="w-full justify-center">
        Создать проверку тех. стека
      </Button>

      {/* New button - only visible if registered in RRPO */}
      {isRegisteredInRRPO && (
        <Button variant="default" className="w-full justify-center" onClick={onRRPONotification}>
          Регистрация изменений в РРПО
        </Button>
      )}
    </div>
  )
}
