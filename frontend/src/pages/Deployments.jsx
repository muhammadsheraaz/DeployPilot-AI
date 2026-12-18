function Deployments() {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">WORKSPACE / DEPLOYMENTS</p>
          <h1>Deployments</h1>
          <p className="page-description">
            Review your application deployment history and status.
          </p>
        </div>
      </div>

      <section className="activity-panel deployments-panel">
        <div className="section-heading">
          <div>
            <h2>All deployments</h2>
            <p>Deployment records will be loaded from the backend.</p>
          </div>
        </div>

        <div className="empty-state">
          <div className="empty-icon">▤</div>
          <h3>No deployments found</h3>
          <p>Submitted deployment requests will appear here.</p>
        </div>
      </section>
    </div>
  )
}

export default Deployments
