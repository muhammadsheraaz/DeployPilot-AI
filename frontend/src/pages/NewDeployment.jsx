function NewDeployment() {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">WORKSPACE / NEW DEPLOYMENT</p>
          <h1>New Deployment</h1>
          <p className="page-description">
            Connect your application source to begin the deployment workflow.
          </p>
        </div>
      </div>

      <section className="form-panel">
        <div className="form-section-heading">
          <div className="step-number">01</div>
          <div>
            <h2>Application source</h2>
            <p>Choose how you want to provide your application.</p>
          </div>
        </div>

        <div className="source-options">
          <div className="source-option selected">
            <div className="source-option-icon">⌘</div>
            <div>
              <h3>GitHub Repository</h3>
              <p>Import source code from a GitHub repository.</p>
            </div>
            <span className="option-indicator"></span>
          </div>

          <div className="source-option">
            <div className="source-option-icon">⇧</div>
            <div>
              <h3>ZIP Upload</h3>
              <p>Upload a ZIP archive of your application.</p>
            </div>
            <span className="option-indicator"></span>
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="project-name">Project name</label>
          <input
            id="project-name"
            type="text"
            placeholder="e.g. my-web-application"
          />
          <small>A name to identify this application in your workspace.</small>
        </div>

        <div className="form-field">
          <label htmlFor="github-url">GitHub repository URL</label>
          <input
            id="github-url"
            type="url"
            placeholder="https://github.com/username/repository"
          />
          <small>Repository retrieval and validation will be connected to the backend.</small>
        </div>

        <div className="form-footer">
          <span className="form-note">Source connection is the next implementation step.</span>
          <button className="primary-button" type="button" disabled>
            Continue <span>→</span>
          </button>
        </div>
      </section>
    </div>
  )
}

export default NewDeployment
