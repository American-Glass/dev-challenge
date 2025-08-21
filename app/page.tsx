"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { SearchSection } from "@/components/search-section"
import Image from "next/image"

import { salesOrders } from "@/data/sales-orders"
import { purchaseOrders } from "@/data/purchase-orders"
import { materials } from "@/data/materials"
import { equipments } from "@/data/equipments"
import { workforce } from "@/data/workforce"

// Tipo genérico para representar qualquer item buscável
interface GenericSearchItem {
  [key: string]: any
}

interface SearchData {
  pedidosVenda: GenericSearchItem[]
  pedidosCompra: GenericSearchItem[]
  produtos: GenericSearchItem[]
  equipamentos: GenericSearchItem[]
  maoObra: GenericSearchItem[]
}

export default function MultiSearchPage() {
  const [searchTerm, setSearchTerm] = useState("Mesa Ret")
  const [filteredResults, setFilteredResults] = useState<SearchData | null>(null)
  const [totalResults, setTotalResults] = useState(0)
  const [searchData, setSearchData] = useState<SearchData | null>(null)

  useEffect(() => {
    const transformedData: SearchData = {
      pedidosVenda: salesOrders.map((item: any) => ({
        id: `#${item.SalesOrderID}`,
        descricao: item.MaterialName,
        quantidade: `Qtd: ${item.Quantity} pç`,
        ...item,
      })),
      pedidosCompra: purchaseOrders.map((item: any) => ({
        id: `#${item.id}`,
        descricao: item.description,
        quantidade: `Qtd: ${item.quantity} ${item.unit}`,
        ...item,
      })),
      produtos: materials.map((item: any) => ({
        id: `#${item.id}`,
        descricao: item.name,
        ...item,
      })),
      equipamentos: equipments.map((item: any) => ({
        id: `#${item.id}`,
        descricao: item.name,
        ...item,
      })),
      maoObra: workforce.map((item: any) => ({
        id: item.WorkforceID,
        descricao: item.Name,
        turno: item.Shift,
        ...item,
      })),
    }

    setSearchData(transformedData)
    performSearch("Mesa Ret", transformedData)
  }, [])

  const performSearch = (term: string, data: SearchData) => {
    if (!data || !term.trim()) {
      setFilteredResults(null)
      setTotalResults(0)
      return
    }

    const searchLower = term.toLowerCase()

    const searchAllProperties = (item: GenericSearchItem): boolean => {
      return Object.values(item).some((value) => {
        if (typeof value === "string") {
          return value.toLowerCase().includes(searchLower)
        }
        if (typeof value === "number") {
          return value.toString().includes(searchLower)
        }
        return false
      })
    }

    const filteredPedidosVenda = data.pedidosVenda.filter(searchAllProperties)
    const filteredPedidosCompra = data.pedidosCompra.filter(searchAllProperties)
    const filteredProdutos = data.produtos.filter(searchAllProperties)
    const filteredEquipamentos = data.equipamentos.filter(searchAllProperties)
    const filteredMaoObra = data.maoObra.filter(searchAllProperties)

    const results = {
      pedidosVenda: filteredPedidosVenda,
      pedidosCompra: filteredPedidosCompra,
      produtos: filteredProdutos,
      equipamentos: filteredEquipamentos,
      maoObra: filteredMaoObra,
    }

    const total =
      filteredPedidosVenda.length +
      filteredPedidosCompra.length +
      filteredProdutos.length +
      filteredEquipamentos.length +
      filteredMaoObra.length

    setFilteredResults(results)
    setTotalResults(total)
  }

  const handleSearch = () => {
    if (searchData) {
      performSearch(searchTerm, searchData)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header with Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-8">
            <Image src="/logo-multisearch.png" alt="MultiSearch" width={200} height={60} className="h-auto" />
          </div>

          {/* Search Bar */}
          <div className="max-w-lg mx-auto mb-6">
            <div className="relative">
              <Input
                type="text"
                placeholder="Mesa Ret"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pr-12 h-12 text-base border-gray-300"
              />
              <Button
                onClick={handleSearch}
                size="sm"
                className="absolute right-1 top-1 h-10 w-10 p-0 bg-gray-100 hover:bg-gray-200 text-gray-600"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Results Count */}
          {filteredResults && (
            <p className="text-gray-500 text-sm mb-8">Foram encontrados {totalResults} resultados.</p>
          )}
        </div>

        {/* Search Results */}
        {filteredResults && (
          <div className="max-w-2xl mx-auto space-y-0">
            <SearchSection
              title="Pedidos de Venda"
              items={filteredResults.pedidosVenda}
              itemCount={filteredResults.pedidosVenda.length}
            />
            <SearchSection
              title="Pedidos de Compra"
              items={filteredResults.pedidosCompra}
              itemCount={filteredResults.pedidosCompra.length}
            />
            <SearchSection
              title="Produtos"
              items={filteredResults.produtos}
              itemCount={filteredResults.produtos.length}
            />
            <SearchSection
              title="Equipamentos"
              items={filteredResults.equipamentos}
              itemCount={filteredResults.equipamentos.length}
            />
            <SearchSection
              title="Mão de obra"
              items={filteredResults.maoObra}
              itemCount={filteredResults.maoObra.length}
            />
          </div>
        )}
      </div>
    </div>
  )
}
