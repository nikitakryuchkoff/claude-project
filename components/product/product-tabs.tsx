"use client"

interface ProductTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const tabs = [
  { id: "basic", label: "Основные атрибуты" },
  { id: "production", label: "Производственные атрибуты" },
  { id: "marketing", label: "Маркетинговые атрибуты" },
  { id: "legal", label: "Юридические атрибуты" },
  { id: "certification", label: "Сертификация" },
]

export function ProductTabs({ activeTab, onTabChange }: ProductTabsProps) {
  return (
    <div className="border-b border-border">
      <nav className="flex gap-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`pb-3 text-sm font-medium transition-colors relative ${
              activeTab === tab.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
            {activeTab === tab.id && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground" />}
          </button>
        ))}
      </nav>
    </div>
  )
}
