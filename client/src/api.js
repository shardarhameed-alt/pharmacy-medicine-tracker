async function request(url, options) {
  const res = await fetch(url, options)
  if (!res.ok) {
    const message = await res.text()
    throw new Error(message || 'Request failed')
  }
  return res.json()
}

export function getMedicines(search) {
  const query = search ? `?search=${encodeURIComponent(search)}` : ''
  return request(`/api/medicines${query}`)
}

export function addMedicine(medicine) {
  return request('/api/medicines', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(medicine),
  })
}

export function getSales() {
  return request('/api/sales')
}

export function sellMedicine(medicineId, quantity) {
  return request('/api/sales', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ medicineId, quantity }),
  })
}
