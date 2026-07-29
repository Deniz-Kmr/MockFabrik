import { HashRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SchemaBuilderPage from './pages/SchemaBuilderPage'
import ResultPage from './pages/ResultPage'
import MySchemasPage from './pages/MySchemasPage'

function App() {
  return (
    <HashRouter>
      <div className="min-h-screen bg-bg font-body">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/builder" element={<SchemaBuilderPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/my-schemas" element={<MySchemasPage />} />
        </Routes>
      </div>
    </HashRouter>
  )
}

export default App
