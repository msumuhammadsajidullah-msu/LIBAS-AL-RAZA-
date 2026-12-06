import { useState } from 'react'

export default function App() {
  const [customers, setCustomers] = useState([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [length, setLength] = useState('')
  const [chest, setChest] = useState('')
  const [shoulder, setShoulder] = useState('')

  const addCustomer = () => {
    if (!name) return alert('نام لکھیں')
    const newCustomer = { id: Date.now(), name, phone, length, chest, shoulder, date: new Date().toLocaleDateString() }
    setCustomers([newCustomer, ...customers])
    setName(''); setPhone(''); setLength(''); setChest(''); setShoulder('')
    alert('کسٹمر سیو ہو گیا!')
  }

  return (
    <div style={{ maxWidth: 500, margin: '20px auto', padding: 15 }}>
      <h1 style={{ textAlign: 'center', marginBottom: 5 }}>Libas Al Raza</h1>
      <p style={{ textAlign: 'center', marginBottom: 20 }}>Tailoring App - درزی ایپ</p>

      <div style={{ background: 'white', padding: 15, borderRadius: 12 }}>
        <h3>نیا کسٹمر شامل کریں</h3><br />
        <input placeholder="کسٹمر کا نام" value={name} onChange={e => setName(e.target.value)} /><br /><br />
        <input placeholder="موبائل نمبر" value={phone} onChange={e => setPhone(e.target.value)} /><br /><br />
        <input placeholder="لمبائی" value={length} onChange={e => setLength(e.target.value)} /><br /><br />
        <input placeholder="چھاتی" value={chest} onChange={e => setChest(e.target.value)} /><br /><br />
        <input placeholder="کندھا" value={shoulder} onChange={e => setShoulder(e.target.value)} /><br /><br />
        <button onClick={addCustomer} style={{ width: '100%', padding: 12, background: '#1a7a4a', color: 'white', border: 'none', borderRadius: 8, fontSize: 16 }}>Save کریں</button>
      </div>

      <h3 style={{ marginTop: 20 }}>کسٹمر لسٹ ({customers.length})</h3>
      {customers.map(c => (
        <div key={c.id} style={{ background: 'white', padding: 12, borderRadius: 10, marginTop: 10 }}>
          <b>{c.name}</b> - {c.phone}<br />
          لمبائی: {c.length} | چھاتی: {c.chest} | کندھا: {c.shoulder}<br />
          <small>{c.date}</small>
        </div>
      ))}
      {customers.length === 0 && <p style={{ marginTop: 10 }}>ابھی کوئی کسٹمر نہیں ہے</p>}
    </div>
  )
}
