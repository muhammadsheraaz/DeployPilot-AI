import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import NewDeployment from './pages/NewDeployment'
import Deployments from './pages/Deployments'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/new-deployment" element={<NewDeployment />} />
            <Route path="/deployments" element={<Deployments />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
