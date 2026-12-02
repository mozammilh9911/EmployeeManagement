
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Users,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

import { loginUser } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';

import './Login.css';

function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');

    try {
      setLoading(true);

      const credentials = {
        email: formData.email.trim(),
        password: formData.password
      };

      const response = await loginUser(credentials);

      if (!response.token) {
        throw new Error('Authentication token was not received.');
      }

      const userData = {
        username: response.username,
        email: response.email
      };

      // Save authentication data through AuthContext.
      login(userData, response.token);

      // Open the dashboard after successful login.
      navigate('/dashboard');

    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        'Login failed. Please try again.';

      setError(
        typeof errorMessage === 'string'
          ? errorMessage
          : 'Invalid email or password.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-background-glow login-glow-one"></div>
      <div className="login-background-glow login-glow-two"></div>

      <section className="login-layout">

        <div className="login-brand-panel">
          <Link to="/" className="login-brand">
            <div className="login-brand-icon">
              <Users size={25} />
            </div>

            <span>
              Nexus<span className="brand-highlight">HR</span>
            </span>
          </Link>

          <div className="login-brand-content">
            <div className="login-eyebrow">
              <Sparkles size={15} />
              SMARTER WORKFORCE MANAGEMENT
            </div>

            <h1>
              Your people.
              <br />
              Your <span>greatest</span>
              <br />
              advantage.
            </h1>

            <p>
              Bring your people, processes and performance
              together in one intelligent workforce platform.
            </p>

            <div className="login-feature-list">
              <div className="login-feature">
                <div className="login-feature-icon">
                  <Users size={19} />
                </div>

                <div>
                  <h3>People management</h3>
                  <p>Manage your workforce in one place.</p>
                </div>
              </div>

              <div className="login-feature">
                <div className="login-feature-icon">
                  <ShieldCheck size={19} />
                </div>

                <div>
                  <h3>Secure access</h3>
                  <p>Protected authentication and access.</p>
                </div>
              </div>
            </div>
          </div>

          <p className="login-brand-footer">
            © 2026 NexusHR. All rights reserved.
          </p>
        </div>

        <div className="login-form-panel">
          <div className="login-form-container">

            <div className="login-mobile-brand">
              <div className="login-brand-icon">
                <Users size={23} />
              </div>

              <span>
                Nexus<span className="brand-highlight">HR</span>
              </span>
            </div>

            <div className="login-welcome">
              <div className="login-welcome-badge">
                <span className="status-dot"></span>
                SECURE WORKSPACE
              </div>

              <h2>Welcome back</h2>

              <p>
                Enter your credentials to access your workspace.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">

              <div className="login-input-group">
                <label htmlFor="email">Email address</label>

                <div className="login-input-wrapper">
                  <Mail size={19} />

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="login-input-group">
                <label htmlFor="password">Password</label>

                <div className="login-input-wrapper">
                  <LockKeyhole size={19} />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="login-error" role="alert">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="login-submit-button"
                disabled={loading}
              >
                <span>
                  {loading ? 'Signing in...' : 'Sign in to workspace'}
                </span>

                {!loading && <ArrowRight size={19} />}
              </button>

            </form>

            <div className="login-security-note">
              <ShieldCheck size={17} />
              Your workspace is protected with secure authentication.
            </div>

            <div className="login-register-link">
              Don't have an account?
              <Link to="/register">Create account</Link>
            </div>

          </div>
        </div>

      </section>
    </main>
  );
}

export default Login;
