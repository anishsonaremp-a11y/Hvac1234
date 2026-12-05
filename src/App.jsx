import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/AppShell';
import RevenueLeakageScreen from './screens/RevenueLeakageScreen';
import Pipeline from './pages/Pipeline';
import Timeline from './pages/Timeline';
import Report from './pages/Report';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<RevenueLeakageScreen />} />
          <Route path="/pipeline" element={<Pipeline />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/report" element={<Report />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
