"use client"

import { useState } from "react"
import { ProductHeader } from "./product/product-header"
import { ProductTabs } from "./product/product-tabs"
import { LegalAttributesTab } from "./product/legal-attributes-tab"

export function ProductVersionCard() {
  const [activeTab, setActiveTab] = useState("legal")

  const product = {
    name: "Platform V Archiving",
    code: "ARC",
    alternativeNames: ["TCA"],
    status: "deployment_cancelled",
    version: "3.0.0",
    isRegisteredInRospatent: true,
    isRegisteredInRRPO: true,
  }

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <ProductHeader product={product} />
      <ProductTabs activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="mt-6">
        {activeTab === "legal" && <LegalAttributesTab product={product} />}
        {activeTab !== "legal" && (
          <div className="p-8 text-center text-muted-foreground">Содержимое вкладки в разработке</div>
        )}
      </div>
    </div>
  )
}
