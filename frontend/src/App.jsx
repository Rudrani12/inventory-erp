import { useState, useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')

  const load = () => {
    fetch('/api/products')
      .then(r => r.json())
      .then(d => setProducts(d))
  }

  useEffect(() => { load() }, [])

  const add = async (e) => {
    e.preventDefault()
    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name, price: price, quantity: 10 })
    })
    setName('')
    setPrice('')
    load()
  }

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Inventory ERP Mini</h1>
      <form onSubmit={add} style={{ display: 'flex', gap: 10 }}>
        <input placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
        <button type="submit">Add Product</button>
      </form>
      <ul>
        {products.map((p) => <li key={p.id}>{p.name} - Rs. {p.price} - Qty: {p.quantity}</li>)}
      </ul>
    </div>
  )
}
export default App