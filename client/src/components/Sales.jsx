import { useState } from 'react'
import { sellMedicine } from '../api'

function Sales({ medicines, sales, onSold }) {
  const [medicineId, setMedicineId] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    try {
      const sale = await sellMedicine(Number(medicineId), Number(quantity))
      setMessage(`Sold ${sale.quantity} x ${sale.medicineName}.`)
      setQuantity(1)
      onSold()
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <section className="card">
      <h2>Sales</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Medicine
          <select value={medicineId} onChange={(e) => setMedicineId(e.target.value)} required>
            <option value="">-- Select --</option>
            {medicines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.fullName} ({m.quantity} in stock)
              </option>
            ))}
          </select>
        </label>
        <label>
          Quantity
          <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
        </label>
        <button type="submit">Sell</button>
        {message && <p className="message">{message}</p>}
      </form>

      <h3>Sale Records</h3>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Medicine</th>
            <th>Qty</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {sales.length === 0 && (
            <tr>
              <td colSpan="4">No sales yet.</td>
            </tr>
          )}
          {sales.map((s) => (
            <tr key={s.id}>
              <td>{new Date(s.soldAt).toLocaleString()}</td>
              <td>{s.medicineName}</td>
              <td>{s.quantity}</td>
              <td>{s.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default Sales
