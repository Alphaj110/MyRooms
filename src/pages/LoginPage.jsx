import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context';
import { useToast } from '../hooks';
import { Button, Input, Card, CardContent } from '../components/UI';
import { Alert } from '../components/Feedback';
import { validateEmail, validatePassword } from '../utils/helpers';
import { Mail, Lock, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { success, error: showError } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));
      login(formData.email, formData.password);
      success('Login successful!');
      navigate('/dashboard');
    } catch (err) {
      showError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setFormData({
      email: 'demo@example.com',
      password: 'password123',
    });
  };

  return (
    <div className="animate-slideIn">
      <Card className="bg-white/95 dark:bg-neutral-800/95 backdrop-blur">
        <CardContent className="pt-6">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">Welcome Back</h1>
            <p className="text-neutral-600 dark:text-neutral-400">Manage your rooms and reservations</p>
          </div>

          <Alert
            type="info"
            title="Demo Login"
            message="Use any email and password 'password123' to login"
            icon={AlertCircle}
          />

          <form onSubmit={handleSubmit} className="space-y-4 mt-6">
            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helpText={errors.email}
              required
            />

            <Input
              label="Password"
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helpText={errors.password}
              required
            />

            <Button type="submit" variant="primary" size="lg" fullWidth loading={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="lg"
              fullWidth
              onClick={handleDemoLogin}
              disabled={loading}
            >
              Use Demo Account
            </Button>
          </form>

          <div className="mt-6 p-4 bg-neutral-50 dark:bg-neutral-700 rounded-lg">
            <p className="text-xs text-neutral-600 dark:text-neutral-300">
              <strong>Demo Credentials:</strong>
              <br />
              Email: demo@example.com
              <br />
              Password: password123
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
