import { Badge } from "@/components/ui/badge"

interface ProductHeaderProps {
  product: {
    name: string
    status: string
  }
}

export function ProductHeader({ product }: ProductHeaderProps) {
  const statusLabels: Record<string, string> = {
    deployment_cancelled: "Внедрение отменено",
    active: "Активен",
    draft: "Черновик",
  }

  return (
    <div className="flex items-center gap-4 mb-6">
      <h1 className="text-2xl font-semibold text-foreground">Карточка версии продукта {product.name}</h1>
      <Badge variant="outline" className="text-muted-foreground border-border">
        {statusLabels[product.status] || product.status}
      </Badge>
    </div>
  )
}
