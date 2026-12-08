import { useState } from 'react'
import { addMedicine } from '../api'

const emptyForm = {
  fullName: '',
  brand: '',
  expiryDate: '',
  quantity: '',
  price: '',
  notes: '',
}

function AddMedicine({ onAdded }) {
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState('')

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    try {
      await addMedicine({
        ...form,
        quantity: Number(form.quantity),
        price: Number(form.price),
      })
      setForm(emptyForm)
      setMessage('Medicine added.')
      onAdded()
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <section className="card">
      <h2>Add Medicine</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Full Name
          <input name="fullName" value={form.fullName} onChange={handleChange} required />
        </label>
        <label>
          Brand
          <input name="brand" value={form.brand} onChange={handleChange} required />
        </label>
        <label>
          Expiry Date
          <input type="date" name="expiryDate" value={form.expiryDate} onChange={handleChange} required />
        </label>
        <label>
          Quantity
          <input type="number" name="quantity" min="0" value={form.quantity} onChange={handleChange} required />
        </label>
        <label>
          Price
          <input type="number" name="price" min="0" step="0.01" value={form.price} onChange={handleChange} required />
        </label>
        <label>
          Notes
          <textarea name="notes" value={form.notes} onChange={handleChange} />
        </label>
        <button type="submit">Add</button>
        {message && <p className="message">{message}</p>}
      </form>
    </section>
  )
}

export default AddMedicine
