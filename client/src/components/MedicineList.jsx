function daysUntil(dateText) {
  const [year, month, day] = dateText.split('-').map(Number)
  const expiry = new Date(year, month - 1, day)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((expiry - today) / (1000 * 60 * 60 * 24))
}


function rowClass(medicine) {
  if (daysUntil(medicine.expiryDate) < 30) return 'expiring'
  if (medicine.quantity < 10) return 'low-stock'
  return ''
}

function MedicineList({ medicines, search, onSearchChange }) {
  return (
    <section>
      <div className="list-header">
        <h2>Medicines</h2>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Brand</th>
            <th>Expiry Date</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {medicines.length === 0 && (
            <tr>
              <td colSpan="5">No medicines found.</td>
            </tr>
          )}
          {medicines.map((m) => (
            <tr key={m.id} className={rowClass(m)}>
              <td>{m.fullName}</td>
              <td>{m.brand}</td>
              <td>{m.expiryDate}</td>
              <td>{m.quantity}</td>
              <td>{m.price.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="legend">
        <span className="box expiring"></span> Expires in less than 30 days
        <span className="box low-stock"></span> Less than 10 in stock
      </p>
    </section>
  )
}

export default MedicineList
