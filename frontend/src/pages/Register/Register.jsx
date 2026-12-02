
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  Users,
  ShieldCheck,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

import { registerUser } from '../../services/authService';
import './Register.css';

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

    setError('');
    setSuccess('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setSuccess('');

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);

      const userData = {
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password
      };

      const response = await registerUser(userData);

      setSuccess(response.message || 'Registration successful!');

      setFormData({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
      });
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data ||
        'Registration failed. Please try again.';

      setError(
        typeof errorMessage === 'string'
          ? errorMessage
          : 'Please check your details and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="register-page">
      <div className="register-background-glow register-glow-one"></div>
      <div className="register-background-glow register-glow-two"></div>

      <section className="register-layout">
        <div className="register-brand-panel">
          <Link to="/" className="register-brand">
            <div className="register-brand-icon">
              <Users size={25} />
            </div>

            <span>
              Nexus<span className="brand-highlight">HR</span>
            </span>
          </Link>

          <div className="register-brand-content">
            <div className="register-eyebrow">
              <Sparkles size={15} />
              BUILD YOUR WORKSPACE
            </div>

            <h1>
              Great teams
              <br />
              start with
              <br />
              <span>great tools.</span>
            </h1>

            <p>
              Create your account and experience a smarter,
              more connected way to manage your workforce.
            </p>

            <div className="register-benefits">
              <div>
                <CheckCircle2 size={19} />
                <span>Centralized employee management</span>
              </div>

              <div>
                <CheckCircle2 size={19} />
                <span>Secure account authentication</span>
              </div>

              <div>
                <CheckCircle2 size={19} />
                <span>One organized workspace</span>
              </div>
            </div>
          </div>

          <p className="register-brand-footer">
            © 2026 NexusHR. All rights reserved.
          </p>
        </div>

        <div className="register-form-panel">
          <div className="register-form-container">
            <div className="register-mobile-brand">
              <div className="register-brand-icon">
                <Users size={23} />
              </div>

              <span>
                Nexus<span className="brand-highlight">HR</span>
              </span>
            </div>

            <div className="register-welcome">
              <div className="register-welcome-badge">
                <span className="register-status-dot"></span>
                CREATE YOUR ACCOUNT
              </div>

              <h2>Create an account</h2>

              <p>
                Get started by entering your details below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="register-form">
              <div className="register-input-group">
                <label htmlFor="username">Full name</label>

                <div className="register-input-wrapper">
                  <UserRound size={19} />

                  <input
                    type="text"
                    id="username"
                    name="username"
                    placeholder="Enter your full name"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="register-input-group">
                <label htmlFor="register-email">Email address</label>

                <div className="register-input-wrapper">
                  <Mail size={19} />

                  <input
                    type="email"
                    id="register-email"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="register-input-group">
                <label htmlFor="register-password">Password</label>

                <div className="register-input-wrapper">
                  <LockKeyhole size={19} />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="register-password"
                    name="password"
                    placeholder="Minimum 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              <div className="register-input-group">
                <label htmlFor="confirm-password">Confirm password</label>

                <div className="register-input-wrapper">
                  <ShieldCheck size={19} />

                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirm-password"
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword ? 'Hide password' : 'Show password'
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="register-error" role="alert">
                  {error}
                </div>
              )}

              {success && (
                <div className="register-success" role="status">
                  <CheckCircle2 size={17} />
                  {success}
                  <Link to="/login">Sign in now</Link>
                </div>
              )}

              <button
                type="submit"
                className="register-submit-button"
                disabled={loading}
              >
                <span>
                  {loading ? 'Creating account...' : 'Create your account'}
                </span>

                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            <div className="register-security-note">
              <ShieldCheck size={17} />
              Your information is protected.
            </div>

            <div className="register-login-link">
              Already have an account?
              <Link to="/login">Sign in</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Register;
