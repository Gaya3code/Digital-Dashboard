import { useState } from 'react'
import '../styles/Dashboard.css'

function Dashboard({ user, onLogout }) {
  const [tools] = useState([
    {
      id: 1,
      name: 'Google Analytics',
      status: 'Connected',
      icon: '📊',
      metrics: { users: '15.2K', sessions: '24.8K', bounceRate: '42%' },
      color: '#4285F4',
    },
    {
      id: 2,
      name: 'Facebook Ads',
      status: 'Connected',
      icon: '👥',
      metrics: { spend: '$2,450', impressions: '125K', clicks: '5.2K' },
      color: '#1877F2',
    },
    {
      id: 3,
      name: 'Google Ads',
      status: 'Connected',
      icon: '🎯',
      metrics: { spend: '$1,890', impressions: '89K', ctr: '3.2%' },
      color: '#4285F4',
    },
    {
      id: 4,
      name: 'Instagram Insights',
      status: 'Pending',
      icon: '📸',
      metrics: { followers: '8.5K', engagement: '6.2%', reach: '45K' },
      color: '#E1306C',
    },
    {
      id: 5,
      name: 'LinkedIn Analytics',
      status: 'Connected',
      icon: '💼',
      metrics: { impressions: '12.3K', clicks: '892', followers: '3.2K' },
      color: '#0A66C2',
    },
    {
      id: 6,
      name: 'Mailchimp',
      status: 'Connected',
      icon: '📧',
      metrics: { subscribers: '45K', openRate: '28%', clickRate: '5.1%' },
      color: '#FFE01B',
    },
    {
      id: 7,
      name: 'SEO Tools',
      status: 'Disconnected',
      icon: '🔍',
      metrics: { ranking: '245', traffic: '8.9K', keywords: '1.2K' },
      color: '#FF6B6B',
    },
    {
      id: 8,
      name: 'Hootsuite',
      status: 'Connected',
      icon: '📅',
      metrics: { posts: '124', engagement: '4.8K', followers: '12.3K' },
      color: '#00B4D8',
    },
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('All')

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === 'All' || tool.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'Connected':
        return '#4CAF50'
      case 'Pending':
        return '#FF9800'
      case 'Disconnected':
        return '#F44336'
      default:
        return '#999'
    }
  }

  const stats = {
    totalTools: tools.length,
    connected: tools.filter(t => t.status === 'Connected').length,
    pending: tools.filter(t => t.status === 'Pending').length,
    disconnected: tools.filter(t => t.status === 'Disconnected').length,
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>📊 Digital Marketing Dashboard</h1>
          <div className="user-info">
            <img src={user.avatar} alt={user.name} className="avatar" />
            <div>
              <p className="user-name">{user.name}</p>
              <p className="user-email">{user.email}</p>
            </div>
          </div>
        </div>
        <button onClick={onLogout} className="logout-button">Logout</button>
      </header>

      <main className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🔗</div>
            <div className="stat-info">
              <h3>{stats.connected}</h3>
              <p>Connected</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>{stats.pending}</h3>
              <p>Pending</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">❌</div>
            <div className="stat-info">
              <h3>{stats.disconnected}</h3>
              <p>Disconnected</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>{stats.totalTools}</h3>
              <p>Total Tools</p>
            </div>
          </div>
        </div>

        <div className="filters-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search marketing tools..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
          <div className="filter-buttons">
            {['All', 'Connected', 'Pending', 'Disconnected'].map(status => (
              <button
                key={status}
                className={`filter-btn ${selectedStatus === status ? 'active' : ''}`}
                onClick={() => setSelectedStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="tools-grid">
          {filteredTools.map(tool => (
            <div key={tool.id} className="tool-card">
              <div className="tool-header" style={{ borderTopColor: tool.color }}>
                <div className="tool-icon">{tool.icon}</div>
                <div className="tool-title">
                  <h3>{tool.name}</h3>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(tool.status) }}
                  >
                    {tool.status}
                  </span>
                </div>
              </div>

              <div className="tool-metrics">
                {Object.entries(tool.metrics).map(([key, value]) => (
                  <div key={key} className="metric">
                    <span className="metric-label">{key}:</span>
                    <span className="metric-value">{value}</span>
                  </div>
                ))}
              </div>

              <div className="tool-actions">
                {tool.status === 'Disconnected' ? (
                  <button className="action-btn connect-btn">
                    ✓ Connect
                  </button>
                ) : tool.status === 'Pending' ? (
                  <button className="action-btn pending-btn">
                    ⏳ Complete Setup
                  </button>
                ) : (
                  <button className="action-btn view-btn">
                    👁️ View Details
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="empty-state">
            <p>No tools found matching your criteria</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard
