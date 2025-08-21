const express = require("express")
const cors = require("cors")
const fs = require("fs")
const path = require("path")

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Carrega os dados uma única vez ao iniciar o servidor
let data = {
  sales_orders: [],
  purchase_orders: [],
  materials: [],
  equipments: [],
  workforce: [],
}

const loadData = () => {
  try {
    data.sales_orders = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "sales_orders.json"), "utf8"))
    data.purchase_orders = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "purchase_orders.json"), "utf8"))
    data.materials = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "materials.json"), "utf8"))
    data.equipments = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "equipments.json"), "utf8"))
    data.workforce = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "workforce.json"), "utf8"))
    console.log("Dados carregados com sucesso.")
  } catch (error) {
    console.error("Erro ao carregar dados:", error)
  }
}

loadData()

// Função de busca agrupada por categoria
const searchInData = (data, query) => {
  const searchTerm = (query || "").toLowerCase()
  const filtered = {}
  let total = 0

  Object.entries(data).forEach(([category, items]) => {
    const filteredItems = items.filter((item) =>
      Object.values(item).some(
        (value) => value && value.toString().toLowerCase().includes(searchTerm)
      )
    )
    filtered[category] = filteredItems
    total += filteredItems.length
  })

  return { filtered, total }
}

// Rota de busca
app.get("/search", (req, res) => {
  loadData(); // para recarregar antes de buscar
  const { q = "" } = req.query
  const results = searchInData(data, q)
  res.json({ result: results.filtered, total: results.total })
})

// Rota teste
app.get("/", (req, res) => {
  res.json({ message: "API de Busca Multidados funcionando!" })
})

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})
