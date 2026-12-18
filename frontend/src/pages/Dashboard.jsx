import { Link } from 'react-router-dom'

function Dashboard() {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">WORKSPACE / OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="page-description">
            Manage your application deployments from one place.
          </p>
        </div>

        <Link to="/new-deployment" className="primary-button">
          <span>＋</span> New Deployment
        </Link>
      </div>

      <section className="welcome-panel">
        <div className="welcome-content">
          <span className="welcome-label">DEPLOYPILOT AI</span>
          <h2>From application source to cloud deployment.</h2>
          <p>
            Bring your application source code. DeployPilot will help you
            analyze it, prepare deployment configuration, and manage the
            deployment workflow.
          </p>
          <Link to="/new-deployment" className="welcome-button">
            Start a deployment <span>→</span>
          </Link>
        </div>
        <div className="welcome-graphic">
          <div className="graphic-orbit orbit-one"></div>
          <div className="graphic-orbit orbit-two"></div>
          <div className="graphic-core">DP</div>
          <div className="graphic-node node-one">CODE</div>
          <div className="graphic-node node-two">AI</div>
          <div className="graphic-node node-three">CLOUD</div>
        </div>
      </section>

      <div className="section-heading">
        <div>
          <h2>Workspace summary</h2>
          <p>Your deployment activity will appear here.</p>
        </div>
      </div>

      <section className="summary-grid">
        <div className="summary-card">
          <span className="summary-icon">▤</span>
          <p>Total deployments</p>
          <h3>—</h3>
          <small>No deployment records yet</small>
        </div>

        <div className="summary-card">
          <span className="summary-icon">◷</span>
          <p>In progress</p>
          <h3>—</h3>
          <small>Live status will appear here</small>
        </div>

        <div className="summary-card">
          <span className="summary-icon">✓</span>
          <p>Successful deployments</p>
          <h3>—</h3>
          <small>Based on actual deployment records</small>
        </div>
      </section>

      <section className="activity-panel">
        <div className="section-heading">
          <div>
            <h2>Recent activity</h2>
            <p>Your latest project and deployment events.</p>
          </div>
          <Link to="/deployments" className="text-link">View history →</Link>
        </div>

        <div className="empty-state">
          <div className="empty-icon">⌁</div>
          <h3>No activity yet</h3>
          <p>Once you submit an application, its activity will be listed here.</p>
          <Link to="/new-deployment" className="text-link">Create your first deployment →</Link>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
