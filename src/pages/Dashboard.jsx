import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [sortOption, setSortOption] = useState('')

  const navigate = useNavigate()

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err))
  }, [])

  const processedUsers = useMemo(() => {
    let filtered = users.filter(user =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    )

    if (!sortOption) return filtered

    return [...filtered].sort((a, b) => {
      let valA = ''
      let valB = ''

      if (sortOption.includes('name')) {
        valA = a.name.toLowerCase()
        valB = b.name.toLowerCase()
      } else {
        valA = a.company.name.toLowerCase()
        valB = b.company.name.toLowerCase()
      }

      if (valA < valB) return sortOption.includes('asc') ? -1 : 1
      if (valA > valB) return sortOption.includes('asc') ? 1 : -1
      return 0
    })
  }, [users, search, sortOption])

  return (
    <div className="min-h-screen px-4 sm:px-6 py-6">
      
      {/* Title */}
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        User Directory
      </h1>

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6">
        
        <input
          type="text"
          placeholder="Search..."
          className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 w-full sm:max-w-md"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 w-full sm:w-auto"
        >
          <option value="">Sort By</option>
          <option value="name-asc">Name (A → Z)</option>
          <option value="name-desc">Name (Z → A)</option>
          <option value="company-asc">Company (A → Z)</option>
          <option value="company-desc">Company (Z → A)</option>
        </select>
      </div>

      {/* 📱 Mobile View (Cards) */}
      <div className="grid gap-4 sm:hidden">
        {processedUsers.map(user => (
          <div
            key={user.id}
            onClick={() => navigate(`/user/${user.id}`)}
            className="bg-gray-900 border border-gray-800 rounded-lg p-4 cursor-pointer hover:bg-gray-800"
          >
            <h2 className="text-lg font-semibold">{user.name}</h2>
            <p className="text-gray-400">{user.email}</p>
            <p className="text-gray-400">{user.phone}</p>
            <p className="text-sm mt-2">{user.company.name}</p>
          </div>
        ))}
      </div>

      {/* 💻 Desktop View (Table) */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full border border-gray-800 rounded-lg">
          <thead className="bg-gray-900">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Company</th>
            </tr>
          </thead>

          <tbody>
            {processedUsers.map(user => (
              <tr
                key={user.id}
                onClick={() => navigate(`/user/${user.id}`)}
                className="border-t border-gray-800 hover:bg-gray-800 cursor-pointer"
              >
                <td className="p-3">{user.name}</td>
                <td className="p-3 text-gray-400">{user.email}</td>
                <td className="p-3 text-gray-400">{user.phone}</td>
                <td className="p-3">{user.company.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard