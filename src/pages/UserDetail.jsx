import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data))
  }, [id])

  if (!user) return <p className="p-6 text-center">Loading...</p>

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-6">
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6 w-full max-w-lg">

        <button
          onClick={() => navigate('/')}
          className="mb-4 text-blue-400 text-sm"
        >
          ← Back
        </button>

        <h2 className="text-xl sm:text-2xl font-bold mb-4">
          {user.name}
        </h2>

        <div className="space-y-2 text-sm sm:text-base">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
          <p><strong>Company:</strong> {user.company.name}</p>
          <p>
            <strong>Address:</strong> {user.address.street}, {user.address.city}
          </p>
        </div>
      </div>
    </div>
  )
}

export default UserDetail