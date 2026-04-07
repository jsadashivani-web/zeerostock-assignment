const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
  { id: 2, name: "Phone", category: "Electronics", price: 20000 },
  { id: 3, name: "Shirt", category: "Clothing", price: 1000 },
  { id: 4, name: "Shoes", category: "Footwear", price: 3000 }
]

app.get('/search', (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query

  let result = products

  // search by name
  if (q) {
    result = result.filter(item =>
      item.name.toLowerCase().includes(q.toLowerCase())
    )
  }

  // filter by category
  if (category) {
    result = result.filter(item => item.category === category)
  }

  // filter by price
  if (minPrice) {
    result = result.filter(item => item.price >= Number(minPrice))
  }

  if (maxPrice) {
    result = result.filter(item => item.price <= Number(maxPrice))
  }

  res.json(result)
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})