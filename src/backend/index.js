
const venda = require("./data/sales_orders.json");
const compras = require("./data/purchase_orders.json");
const produtos = require("./data/materials.json");
const equipamentos = require("./data/equipments.json");
const maodeobra = require("./data/workforce.json");

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const port = 5000;

app.get("/search/:query", (req, res) => {
  const query = req.params.query.toLowerCase();

  //Filtragem

  const filtradosVenda = venda.filter((item) =>
    item.MaterialName.toLowerCase().includes(query)
  );

  const filtradosCompras = compras.filter((item) =>
    item.MaterialName.toLowerCase().includes(query)
  );

  const filtradosProdutos = produtos.filter((item) =>
    item.MaterialName.toLowerCase().includes(query)
  );

  const filtradosEquipamentos = equipamentos.filter((item) =>
    item.EquipmentName.toLowerCase().includes(query)
  );

  const filtradosMaoDeObra = maodeobra.filter((item) =>
    item.Name.toLowerCase().includes(query)
  );

  //Transforma em objeto

  const objVenda = filtradosVenda.map((item) => ({
    id: item.SalesOrderID,
    Nome: item.MaterialName,
    Qtd: item.Quantity,
  }));

  const objCompras = filtradosCompras.map((item) => ({
    id: item.PurchaseOrderID,
    Nome: item.MaterialName,
    Qtd: item.Quantity,
  }));

  const objProdutos = filtradosProdutos.map((item) => ({
    id: item.MaterialID,
    Nome: item.MaterialName,
  }));

  const objEquipamentos = filtradosEquipamentos.map((item) => ({
    id: item.EquipmentID,
    Nome: item.EquipmentName,
  }));

  const objMaoDeObra = filtradosMaoDeObra.map((item) => ({
    id: item.WorkforceID,
    Nome: item.Name,
  }));

  res.json({
    vendas: objVenda,
    compras: objCompras,
    produtos: objProdutos,
    equipamentos: objEquipamentos,
    mdeobra: objMaoDeObra,
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta: ${port}`);
});
