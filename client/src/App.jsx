import { useEffect, useState } from 'react'
import { getMedicines, getSales } from './api'
import MedicineList from './components/MedicineList'
import AddMedicine from './components/AddMedicine'
import Sales from './components/Sales'

function App() {
  const [medicines, setMedicines] = useState([])
  const [sales, setSales] = useState([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')

  async function loadMedicines() {
    try {
      setMedicines(await getMedicines(search))
    } catch (err) {
      setError(err.message)
    }
  }

  async function loadSales() {
    try {
      setSales(await getSales())
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    loadMedicines()
  }, [search])

  useEffect(() => {
    loadSales()
  }, [])


  function handleSold() {
    loadMedicines()
    loadSales()
  }

  return (
    <div className="container">
      <h1>ABC Pharmacy</h1>
      {error && <p className="error">{error}</p>}

      <MedicineList
        medicines={medicines}
        search={search}
        onSearchChange={setSearch}
      />

      <div className="row">
        <AddMedicine onAdded={loadMedicines} />
        <Sales medicines={medicines} sales={sales} onSold={handleSold} />
      </div>
    </div>
  )
}

export default App
