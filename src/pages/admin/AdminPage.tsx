import { NavBar, Button } from 'react-vant';
import { useNavigate } from 'react-router-dom';

const AdminPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar
        title="Admin Dashboard"
        leftText="Back"
        onClickLeft={() => navigate('/profile')}
      />
      <div className="p-4">
        <p>Admin features coming soon...</p>
      </div>
    </div>
  );
};

export default AdminPage;
