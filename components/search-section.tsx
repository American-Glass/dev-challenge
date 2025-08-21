interface SearchItem {
  id: string
  descricao: string
  quantidade?: string
}

interface SearchSectionProps {
  title: string
  items: SearchItem[]
  itemCount: number
}

export function SearchSection({ title, items, itemCount }: SearchSectionProps) {
  return (
    <div className="bg-white border border-gray-200 mb-0">
      <div className="px-6 py-4">
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-200">
          <h3 className="text-base font-medium text-gray-900">{title}</h3>
          <span className="text-sm text-gray-400">
            ({itemCount} {itemCount === 1 ? "item encontrado" : "itens encontrados"})
          </span>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-gray-400 text-sm">nenhum item encontrado</p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <span className="text-red-600 font-medium text-sm underline cursor-pointer hover:text-red-700">
                    {item.id}
                  </span>
                  <span className="text-gray-700 text-sm">{item.descricao}</span>
                </div>
                {item.quantidade && <span className="text-gray-600 text-sm">{item.quantidade}</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
