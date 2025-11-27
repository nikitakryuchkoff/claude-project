"use client"

import { useState } from "react"
import { GeneralAttributes } from "./general-attributes"
import { CollapsibleSection } from "./collapsible-section"
import { ActionButtons } from "./action-buttons"
import { RRPONotificationSection } from "./rrpo-notification-section"
import { RRPONotificationModal } from "./rrpo-notification-modal"

interface LegalAttributesTabProps {
  product: {
    name: string
    code: string
    alternativeNames: string[]
    isRegisteredInRospatent: boolean
    isRegisteredInRRPO: boolean
  }
}

export function LegalAttributesTab({ product }: LegalAttributesTabProps) {
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false)

  return (
    <div className="space-y-6">
      <GeneralAttributes product={product} />

      <div className="space-y-4">
        <CollapsibleSection title="Регистрация ПО в Роспатенте" defaultOpen={false}>
          <div className="p-4 text-sm text-muted-foreground">Сведения о регистрации в Роспатенте</div>
        </CollapsibleSection>

        <CollapsibleSection title="Регистрация в Реестре отечественного ПО" defaultOpen={false}>
          <div className="p-4 text-sm text-muted-foreground">Сведения о регистрации в РРПО</div>
        </CollapsibleSection>

        {/* New RRPO Notification Section - only visible if registered in RRPO */}
        {product.isRegisteredInRRPO && (
          <RRPONotificationSection onCreateApplication={() => setIsNotificationModalOpen(true)} />
        )}

        <CollapsibleSection title="Анализ Технологического Стека" defaultOpen={false}>
          <div className="p-4 text-sm text-muted-foreground">Сведения об анализе технологического стека</div>
        </CollapsibleSection>
      </div>

      <ActionButtons
        isRegisteredInRRPO={product.isRegisteredInRRPO}
        isRegisteredInRospatent={product.isRegisteredInRospatent}
        onRRPONotification={() => setIsNotificationModalOpen(true)}
      />

      <RRPONotificationModal
        isOpen={isNotificationModalOpen}
        onClose={() => setIsNotificationModalOpen(false)}
        productName={product.name}
        productCode={product.code}
      />
    </div>
  )
}
