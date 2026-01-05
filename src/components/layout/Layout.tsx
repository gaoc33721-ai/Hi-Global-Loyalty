import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Tabbar } from 'react-vant';
import { WapHome, ShopO, UserO } from '@react-vant/icons';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const active = location.pathname.substring(1) || 'home';

  return (
    <div className="min-h-screen pb-16">
      <Outlet />
      <Tabbar value={active} onChange={(v) => navigate(`/${v}`)} fixed placeholder safeAreaInsetBottom>
        <Tabbar.Item name="home" icon={<WapHome />}>Home</Tabbar.Item>
        <Tabbar.Item name="store" icon={<ShopO />}>Store</Tabbar.Item>
        <Tabbar.Item name="profile" icon={<UserO />}>Profile</Tabbar.Item>
      </Tabbar>
    </div>
  );
};

export default Layout;
