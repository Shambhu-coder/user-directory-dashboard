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
    <div className="min-h-screen px-6 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">
        User Directory
      </h1>

      <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">

        {/* Search */}
        <input
          type="text"
          placeholder="Search by name or email..."
          className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 w-full max-w-md"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Sort */}
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="px-4 py-2 rounded-lg bg-gray-800 border border-gray-700"
        >
          <option value="">Sort By</option>
          <option value="name-asc">Name (A → Z)</option>
          <option value="name-desc">Name (Z → A)</option>
          <option value="company-asc">Company (A → Z)</option>
          <option value="company-desc">Company (Z → A)</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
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
            {processedUsers.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center p-4 text-gray-400">
                  No users found
                </td>
              </tr>
            ) : (
              processedUsers.map(user => (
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
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard