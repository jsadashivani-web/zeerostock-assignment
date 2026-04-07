# Part A - Inventory Search API + UI

## 🎯 Objective
Build a simple inventory search system that allows users to filter products by:
- Product name (partial match)
- Category
- Minimum price
- Maximum price

---

## 🚀 Tech Stack
- HTML
- CSS
- JavaScript
- Node.js
- Express

---

## ⚙️ Features
- GET `/search` API
- Case-insensitive search
- Multiple filters supported
- Frontend UI with:
  - Search input
  - Category dropdown
  - Price range inputs
- Displays results dynamically
- Shows "No results found" message

---

## 🔍 API Endpoint

### GET /search

#### Query Parameters:
- `q` → product name
- `category` → product category
- `minPrice` → minimum price
- `maxPrice` → maximum price

#### Example:

---

## 🧠 Search Logic
- Convert both user input and product names to lowercase
- Use `.includes()` for partial matching
- Apply filters step-by-step:
  1. Name filter
  2. Category filter
  3. Price range filter

---

## 🚀 How to Run

```bash
cd part-a
npm install
node server.js