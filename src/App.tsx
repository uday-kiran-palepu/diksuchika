import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { ContactPage } from './pages/ContactPage'
import { CoursesPage } from './pages/CoursesPage'
import { HomePage } from './pages/HomePage'
import { KnowledgePediaPage } from './pages/KnowledgePediaPage'
import { ServicesPage } from './pages/ServicesPage'
import { ToolsPage } from './pages/ToolsPage'
import { WorkshopsPage } from './pages/WorkshopsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="workshops" element={<WorkshopsPage />} />
          <Route path="tools" element={<ToolsPage />} />
          <Route path="knowledgepedia" element={<KnowledgePediaPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
