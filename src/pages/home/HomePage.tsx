import { Button } from 'react-vant';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

const HomePage = () => {
  const { user, profile } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Welcome, {profile?.full_name || user?.email || 'Guest'}</h1>
      <div className="bg-white p-4 rounded-lg shadow mb-4">
        <div className="text-gray-500 text-sm">My Points</div>
        <div className="text-3xl font-bold text-primary">{profile?.points_balance || 0}</div>
      </div>
      
      {!user && (
        <Button type="primary" block onClick={() => navigate('/login')}>
          Login to Earn Points
        </Button>
      )}
    </div>
  );
};

export default HomePage;
