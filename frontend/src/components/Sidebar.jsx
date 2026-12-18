import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">D</div>
        <div>
          <h2>DeployPilot</h2>
          <span>AI PLATFORM ENGINEERING</span>
        </div>
      </div>

      <div className="nav-section">
        <p className="nav-heading">WORKSPACE</p>

        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <span className="nav-icon">⌂</span>
          Overview
        </NavLink>

        <NavLink to="/new-deployment" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <span className="nav-icon">＋</span>
          New Deployment
        </NavLink>

        <NavLink to="/deployments" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <span className="nav-icon">▤</span>
          Deployments
        </NavLink>
      </div>

      <div className="sidebar-bottom">
        <div className="system-status">
          <span className="status-dot"></span>
          <div>
            <strong>Platform status</strong>
            <small>Frontend running</small>
          </div>
        </div>
        <div className="sidebar-version">DeployPilot AI · FYP 2027</div>
      </div>
    </aside>
  )
}

export default Sidebar
