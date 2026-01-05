import { useState } from 'react';
import { Form, Button, Input, Toast } from 'react-vant';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { UserO, Lock, Manager } from '@react-vant/icons';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          data: {
            full_name: values.fullName,
          },
          emailRedirectTo: `${window.location.origin}/login`,
        },
      });

      if (error) throw error;

      Toast.success('Registration successful! Please log in.');
      navigate('/login');
    } catch (error: any) {
      Toast.fail(error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center mb-8">
           <h2 className="text-3xl font-extrabold text-gray-900">Join Hisense Loyalty</h2>
           <p className="mt-2 text-sm text-gray-600">Create your account</p>
        </div>
        
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <Form form={form} onFinish={onFinish} footer={
            <div className="mt-6">
              <Button round block type="primary" nativeType="submit" loading={loading} disabled={loading} color="#009b8e">
                Register
              </Button>
            </div>
          }>
            <Form.Item
              name="fullName"
              rules={[{ required: true, message: 'Please enter your full name' }]}
            >
              <Input 
                prefix={<Manager />} 
                placeholder="Full Name" 
                clearable
              />
            </Form.Item>
            <Form.Item
              name="email"
              rules={[
                { required: true, message: 'Please enter your email' },
                { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' }
              ]}
            >
              <Input 
                prefix={<UserO />} 
                placeholder="Email Address" 
                clearable
              />
            </Form.Item>
            <Form.Item
              name="password"
              rules={[
                { required: true, message: 'Please enter your password' },
                { pattern: /^.{6,}$/, message: 'Password must be at least 6 characters' }
              ]}
            >
              <Input 
                prefix={<Lock />} 
                type="password" 
                placeholder="Password (min 6 chars)" 
                clearable
              />
            </Form.Item>
            <Form.Item
              name="confirmPassword"
              rules={[
                { required: true, message: 'Please confirm your password' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Passwords do not match'));
                  },
                }),
              ]}
            >
              <Input 
                prefix={<Lock />} 
                type="password" 
                placeholder="Confirm Password" 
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
                  Already have an account?
                </span>
              </div>
            </div>

            <div className="mt-6">
              <Link to="/login">
                <Button block round plain type="primary" color="#009b8e">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
