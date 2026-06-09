import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { LoadingScreen } from './components/LoadingScreen';
import { useStoreHydrated } from './hooks/useStoreHydrated';
import { Home } from './pages/Home';
import { Diary } from './pages/Diary';
import { Stats } from './pages/Stats';
import { Settings } from './pages/Settings';

const App = () => {
  const hydrated = useStoreHydrated();

  if (!hydrated) {
    return <LoadingScreen />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/diary" element={<Diary />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
