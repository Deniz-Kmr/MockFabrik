import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import SchemaBuilderPage from './pages/SchemaBuilderPage'
import ResultPage from './pages/ResultPage'
import MySchemasPage from './pages/MySchemasPage'
import MyProjectsPage from './pages/MyProjectsPage'
import ProjectBuilderPage from './pages/ProjectBuilderPage'
import ProjectResultPage from './pages/ProjectResultPage'
import TemplateGalleryPage from './pages/TemplateGalleryPage'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/builder" element={<SchemaBuilderPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/my-schemas" element={<MySchemasPage />} />
          <Route path="/my-projects" element={<MyProjectsPage />} />
          <Route path="/project-builder" element={<ProjectBuilderPage />} />
          <Route path="/project-result" element={<ProjectResultPage />} />
          <Route path="/templates" element={<TemplateGalleryPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
