import { useState, useEffect, useMemo } from 'react'
import UserCard from './components/UserCard'
import UserModal from './components/UserModal'
import styles from './App.module.css'

export default function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [selectedUser, setSelectedUser] = useState(null)

  // Fetch from DummyJSON for more users (100 instead of 10)
  useEffect(() => {
    fetch('https://dummyjson.com/users?limit=100&select=id,firstName,lastName,username,email,phone,company,address,image')
      .then(r => r.json())
      .then(data => {
        // Normalize DummyJSON shape to match JSONPlaceholder shape our components expect
        const normalized = data.users.map(u => ({
          id: u.id,
          name: `${u.firstName} ${u.lastName}`,
          username: u.username,
          email: u.email,
          phone: u.phone,
          website: `${u.username}.dev`,
          company: { name: u.company.name, catchPhrase: u.company.department, bs: u.company.title },
          address: {
            street: u.address.address,
            suite: '',
            city: u.address.city,
            zipcode: u.address.postalCode,
            geo: { lat: '0', lng: '0' }
          },
        }))
        setUsers(normalized)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  // useMemo — only re-runs when users, search, or sortBy changes
  const displayed = useMemo(() => {
    let result = users.filter(u =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.company.name.toLowerCase().includes(search.toLowerCase())
    )
    result = [...result].sort((a, b) => a[sortBy]?.localeCompare(b[sortBy]))
    return result
  }, [users, search, sortBy])

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div>
          <h1>👥 UserHub</h1>
          <p>{users.length} users loaded</p>
        </div>
        <div className={styles.controls}>
          <input
            placeholder="Search by name, email or company..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={styles.search}
          />
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} className={styles.sort}>
            <option value="name">Sort: Name</option>
            <option value="username">Sort: Username</option>
            <option value="email">Sort: Email</option>
          </select>
        </div>
      </header>

      {loading && <p className={styles.status}>Loading users...</p>}

      <div className={styles.grid}>
        {displayed.map(user => (
          <UserCard key={user.id} user={user} onClick={setSelectedUser} />
        ))}
      </div>

      {!loading && displayed.length === 0 && (
        <p className={styles.status}>No users match your search.</p>
      )}

      <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  )
}
