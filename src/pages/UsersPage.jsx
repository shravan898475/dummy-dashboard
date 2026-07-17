import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'

const users = [
  { id: 1, name: 'Ava Brooks', role: 'Product designer', status: 'Active', email: 'ava@example.com', joined: '2024-01-04' },
  { id: 2, name: 'Liam Chen', role: 'Frontend engineer', status: 'Pending', email: 'liam@example.com', joined: '2024-02-18' },
  { id: 3, name: 'Sofia Ruiz', role: 'Customer success', status: 'Active', email: 'sofia@example.com', joined: '2023-11-12' },
  { id: 4, name: 'Noah Patel', role: 'Operations lead', status: 'Pending', email: 'noah@example.com', joined: '2024-04-21' },
  { id: 5, name: 'Mina Alvarez', role: 'Marketing manager', status: 'Active', email: 'mina@example.com', joined: '2023-08-09' },
  { id: 6, name: 'Ethan Wright', role: 'Backend engineer', status: 'Active', email: 'ethan@example.com', joined: '2024-05-07' },
  { id: 7, name: 'Grace Kim', role: 'Data analyst', status: 'Pending', email: 'grace@example.com', joined: '2024-03-14' },
  { id: 8, name: 'Owen Parker', role: 'Growth strategist', status: 'Active', email: 'owen@example.com', joined: '2023-10-26' },
]

const itemsPerPage = 4

const UsersPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' })
  const [currentPage, setCurrentPage] = useState(1)

  const filteredAndSortedUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const filtered = users.filter((user) => {
      if (!query) return true

      return [user.name, user.role, user.status, user.email].some((value) =>
        value.toLowerCase().includes(query),
      )
    })

    const sorted = [...filtered].sort((a, b) => {
      const aValue = a[sortConfig.key]
      const bValue = b[sortConfig.key]

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        const comparison = aValue.localeCompare(bValue)
        return sortConfig.direction === 'asc' ? comparison : -comparison
      }

      return 0
    })

    return sorted
  }, [searchQuery, sortConfig])

  const totalPages = Math.max(1, Math.ceil(filteredAndSortedUsers.length / itemsPerPage))
  const safePage = Math.min(currentPage, totalPages)

  const visibleUsers = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage
    return filteredAndSortedUsers.slice(start, start + itemsPerPage)
  }, [filteredAndSortedUsers, safePage])

  const handleSort = (key) => {
    setSortConfig((current) => {
      if (current.key === key) {
        return {
          key,
          direction: current.direction === 'asc' ? 'desc' : 'asc',
        }
      }

      return { key, direction: 'asc' }
    })
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  return (
    <>
      <PageHeader
        title="Users"
        subtitle="Manage collaborators and monitor account health in one view."
        action={<button className="ghost-btn">Invite user</button>}
      />

      <section className="panel">
        <div className="table-toolbar">
          <label className="search-field" htmlFor="user-search">
            <span>Search</span>
            <input
              id="user-search"
              type="text"
              placeholder="Search by name, role, or status"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value)
                setCurrentPage(1)
              }}
            />
          </label>
          <div className="table-meta">
            Showing {visibleUsers.length} of {filteredAndSortedUsers.length} users
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>
                <button type="button" className="table-sort-btn" onClick={() => handleSort('name')}>
                  Name {sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}
                </button>
              </th>
              <th>
                <button type="button" className="table-sort-btn" onClick={() => handleSort('role')}>
                  Role {sortConfig.key === 'role' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}
                </button>
              </th>
              <th>
                <button type="button" className="table-sort-btn" onClick={() => handleSort('status')}>
                  Status {sortConfig.key === 'status' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {visibleUsers.length > 0 ? (
              visibleUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-cell">
                      <strong>{user.name}</strong>
                      <span>{user.email}</span>
                    </div>
                  </td>
                  <td>{user.role}</td>
                  <td>
                    <span className={`pill ${user.status === 'Active' ? 'active' : 'pending'}`}>
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="empty-state">
                  No users match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="pagination">
          <button
            type="button"
            className="page-btn"
            disabled={safePage === 1}
            onClick={() => handlePageChange(safePage - 1)}
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              type="button"
              className={`page-btn ${page === safePage ? 'active' : ''}`}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            className="page-btn"
            disabled={safePage === totalPages}
            onClick={() => handlePageChange(safePage + 1)}
          >
            Next
          </button>
        </div>
      </section>
    </>
  )
}

export default UsersPage
