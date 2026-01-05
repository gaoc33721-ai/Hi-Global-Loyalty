import { useState } from 'react';
import { Form, Button, Input, Toast, Image } from 'react-vant';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { UserO, Lock } from '@react-vant/icons';

const LoginPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: values.email,
        password: values.password,
      });

      if (error) throw error;

      Toast.success('Login successful');
      navigate('/home');
    } catch (error: any) {
      Toast.fail(error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center mb-8">
           <h2 className="text-3xl font-extrabold text-gray-900">Hisense Loyalty</h2>
           <p className="mt-2 text-sm text-gray-600">Sign in to your account</p>
        </div>
        
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <Form form={form} onFinish={onFinish} footer={
            <div className="mt-6">
              <Button round block type="primary" nativeType="submit" loading={loading} disabled={loading} color="#009b8e">
                Sign In
              </Button>
            </div>
          }>
            <Form.Item
              name="email"
              rules={[{ required: true, message: 'Please enter your email' }]}
            >
              <Input 
                prefix={<UserO />} 
                placeholder="Email Address" 
                clearable
              />
            </Form.Item>
            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Please enter your password' }]}
            >
              <Input 
                prefix={<Lock />} 
                type="password" 
                placeholder="Password" 
                clearable
              />
            </Form.Item>
          </Form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  New to Hisense?
                </span>
              </div>
            </div>

            <div className="mt-6">
              <Link to="/register">
                <Button block round plain type="primary" color="#009b8e">
                  Create an account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
