import { Navigate, Route, Routes } from 'react-router-dom'
import { subApps } from './apps/registry'
import { Hub } from './shell/Hub'
import { Shell } from './shell/Shell'

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Hub />} />
        {subApps.map((app) => (
          <Route key={app.id} path={app.path} element={<app.Component />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
