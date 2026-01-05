import { useState, useEffect } from 'react';
import { Button, Toast, Card } from 'react-vant';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { supabase } from '../../lib/supabase';

const HomePage = () => {
  const { user, profile, initialize } = useAuthStore();
  const navigate = useNavigate();
  const [hasCheckedIn, setHasCheckedIn] = useState(false);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (user) {
      checkTodayStatus();
    }
  }, [user]);

  const checkTodayStatus = async () => {
    if (!user) return;
    const today = new Date().toISOString().split('T')[0];
    const { data } = await supabase
      .from('checkins')
      .select('*')
      .eq('user_id', user.id)
      .eq('checkin_date', today)
      .maybeSingle();
    
    if (data) {
      setHasCheckedIn(true);
    }
  };

  const handleCheckIn = async () => {
    if (!user) return;
    setChecking(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      const points = 10; // Daily check-in points

      // 1. Insert Checkin
      const { error: checkinError } = await supabase
        .from('checkins')
        .insert({
          user_id: user.id,
          checkin_date: today,
          points_earned: points
        });
      
      if (checkinError) {
        if (checkinError.code === '23505') { // Unique violation if configured
           Toast.fail('Already checked in today');
           setHasCheckedIn(true);
           return;
        }
        throw checkinError;
      }

      // 2. Update Profile Points
      const newBalance = (profile?.points_balance || 0) + points;
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ points_balance: newBalance })
        .eq('id', user.id);
      
      if (profileError) throw profileError;

      // 3. Insert History
      await supabase.from('points_history').insert({
        user_id: user.id,
        amount: points,
        type: 'checkin',
        description: `Daily Check-in: ${today}`
      });

      Toast.success(`Checked in! +${points} Points`);
      setHasCheckedIn(true);
      
      // Refresh user profile to update points in UI
      await initialize();

    } catch (error: any) {
      console.error('Check-in error:', error);
      Toast.fail('Check-in failed, please try again.');
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">Welcome, {profile?.full_name || user?.email || 'Guest'}</h1>
      
      <div className="bg-gradient-to-r from-teal-500 to-teal-600 p-6 rounded-xl shadow-lg text-white">
        <div className="text-sm opacity-90 mb-1">My Points</div>
        <div className="text-4xl font-bold">{profile?.points_balance || 0}</div>
      </div>
      
      {user && (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CalendarCheck className="text-teal-600" size={24} />
              <div>
                <h3 className="font-bold text-gray-900">Daily Check-in</h3>
                <p className="text-xs text-gray-500">Get 10 points every day!</p>
              </div>
            </div>
          </div>
          <Button 
            type="primary" 
            block 
            round
            disabled={hasCheckedIn || checking}
            loading={checking}
            onClick={handleCheckIn}
            color={hasCheckedIn ? '#9ca3af' : '#009b8e'}
          >
            {hasCheckedIn ? 'Checked In Today' : 'Check In Now'}
          </Button>
        </div>
      )}

      {!user && (
        <Button type="primary" block onClick={() => navigate('/login')}>
          Login to Earn Points
        </Button>
      )}
    </div>
  );
};

export default HomePage;
