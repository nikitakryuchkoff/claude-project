interface GeneralAttributesProps {
  product: {
    name: string
    code: string
    alternativeNames: string[]
  }
}

export function GeneralAttributes({ product }: GeneralAttributesProps) {
  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <h2 className="text-lg font-medium text-foreground mb-6">Общие атрибуты</h2>

      <div className="space-y-6">
        <div>
          <label className="text-sm text-muted-foreground">Коммерческое наименование продукта</label>
          <p className="mt-1 text-foreground">{product.name}</p>
        </div>

        <div className="border-t border-border pt-4">
          <label className="text-sm text-muted-foreground">Код продукта</label>
          <p className="mt-1 text-foreground">{product.code}</p>
        </div>

        <div className="border-t border-border pt-4">
          <label className="text-sm text-muted-foreground">Альтернативные названия</label>
          <p className="mt-1 text-foreground">{product.alternativeNames.join(", ")}</p>
        </div>
      </div>
    </div>
  )
}
