import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { BottomNav, type Tab } from './BottomNav';

const pathToTab: Record<string, Tab> = {
  '/': 'home',
  '/diary': 'diary',
  '/stats': 'stats',
  '/settings': 'settings',
};

const tabToPath: Record<Tab, string> = {
  home: '/',
  diary: '/diary',
  stats: '/stats',
  settings: '/settings',
};

export const AppLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const activeTab = pathToTab[location.pathname] ?? 'home';

  return (
    <div className="font-sans text-[#3E3A35]">
      <Outlet />
      <BottomNav
        active={activeTab}
        onChange={(tab) => navigate(tabToPath[tab])}
      />
    </div>
  );
};
