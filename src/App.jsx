import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import SchemaBuilderPage from './pages/SchemaBuilderPage'
import ResultPage from './pages/ResultPage'
import MySchemasPage from './pages/MySchemasPage'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/builder" element={<SchemaBuilderPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/my-schemas" element={<MySchemasPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
