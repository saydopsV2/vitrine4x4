import { Route, Routes } from 'react-router-dom'
import { RootLayout } from './components/layout/RootLayout'
import { ScrollManager } from './components/layout/ScrollManager'
import { HomePage } from './pages/HomePage'
import { BuildsPage } from './pages/BuildsPage'
import { ServicesPage } from './pages/ServicesPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <RootLayout>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/builds" element={<BuildsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </RootLayout>
  )
}
