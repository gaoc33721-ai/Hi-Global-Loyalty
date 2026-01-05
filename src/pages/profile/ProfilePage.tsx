import { Button, Cell } from 'react-vant';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const { user, profile, signOut } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary p-8 text-white">
        <div className="text-xl font-bold">{profile?.full_name || 'User'}</div>
        <div className="text-sm opacity-80">{user?.email}</div>
      </div>

      <Cell.Group inset className="mt-4">
        <Cell title="My Points" value={profile?.points_balance || 0} />
        <Cell title="Redemption History" isLink />
        <Cell title="Registered Products" isLink />
      </Cell.Group>

      {profile?.role === 'admin' && (
        <Cell.Group inset className="mt-4">
          <Cell title="Admin Dashboard" isLink onClick={() => navigate('/admin')} />
        </Cell.Group>
      )}

      <div className="p-4 mt-8">
        <Button block type="danger" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </div>
  );
};

export default ProfilePage;
