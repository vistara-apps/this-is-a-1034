import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Charts from './pages/Charts'
import Alerts from './pages/Alerts'
import Settings from './pages/Settings'
import { DataProvider } from './contexts/DataContext'

function App() {
  return (
    <DataProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/charts" element={<Charts />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </AppShell>
    </DataProvider>
  )
}

export default App