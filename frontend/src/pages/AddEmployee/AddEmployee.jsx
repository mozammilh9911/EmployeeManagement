
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import {
  ArrowLeft,
  UserRound,
  Mail,
  Building2,
  Wallet,
  Save,
  ShieldCheck,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

import { createEmployee } from '../../services/employeeService';

import './AddEmployee.css';

function AddEmployee() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    salary: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setSuccess(false);

    if (!formData.name.trim()) {
      setError('Please enter the employee name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!formData.department.trim()) {
      setError('Please select a department.');
      return;
    }

    if (!formData.salary || Number(formData.salary) <= 0) {
      setError('Salary must be greater than zero.');
      return;
    }

    try {
      setLoading(true);

      await createEmployee({
        name: formData.name.trim(),
        email: formData.email.trim(),
        department: formData.department.trim(),
        salary: Number(formData.salary)
      });

      setSuccess(true);

      setTimeout(() => {
        navigate('/employees');
      }, 1000);

    } catch (err) {
      const responseData = err.response?.data;

      const validationErrors = responseData?.errors
        ? Object.values(responseData.errors).flat().join(' ')
        : '';

      setError(
        validationErrors ||
        responseData?.message ||
        (typeof responseData === 'string' ? responseData : '') ||
        'Unable to create employee. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="add-employee-page">

      <div className="add-employee-topbar">
        <Link to="/employees" className="add-employee-back">
          <ArrowLeft size={18} />
          Back to Employees
        </Link>

        <span className="add-employee-secure">
          <ShieldCheck size={15} />
          Secure workspace
        </span>
      </div>

      <div className="add-employee-layout">

        <section className="add-employee-intro">

          <div className="add-employee-icon">
            <UserRound size={28} />
          </div>

          <span className="add-employee-eyebrow">
            WORKFORCE MANAGEMENT
          </span>

          <h1>
            Add a new
            <span> team member.</span>
          </h1>

          <p>
            Bring your people together. Add employee information
            and manage your workforce from one intelligent platform.
          </p>

          <div className="add-employee-feature">
            <CheckCircle2 size={18} />
            <span>Secure employee records</span>
          </div>

          <div className="add-employee-feature">
            <CheckCircle2 size={18} />
            <span>Real-time database integration</span>
          </div>

          <div className="add-employee-feature">
            <CheckCircle2 size={18} />
            <span>Centralized workforce management</span>
          </div>

          <div className="add-employee-decoration">
            <Sparkles size={22} />
          </div>

        </section>

        <section className="add-employee-form-card">

          <div className="add-employee-form-heading">
            <div>
              <span>EMPLOYEE PROFILE</span>
              <h2>Personal information</h2>
              <p>Enter the details of your new team member.</p>
            </div>

            <div className="form-step-indicator">
              01 <span>/ 01</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="add-form-group">
              <label htmlFor="employee-name">
                Full name
              </label>

              <div className="add-form-input">
                <UserRound size={18} />

                <input
                  id="employee-name"
                  name="name"
                  type="text"
                  placeholder="Enter employee full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="add-form-group">
              <label htmlFor="employee-email">
                Email address
              </label>

              <div className="add-form-input">
                <Mail size={18} />

                <input
                  id="employee-email"
                  name="email"
                  type="email"
                  placeholder="employee@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="add-form-group">
              <label htmlFor="employee-department">
                Department
              </label>

              <div className="add-form-input">
                <Building2 size={18} />

                <select
                  id="employee-department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select department</option>
                  <option value="Engineering">Engineering</option>
                  <option value="IT">IT</option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="Operations">Operations</option>
                  <option value="Design">Design</option>
                  <option value="Product">Product</option>
                </select>
              </div>
            </div>

            <div className="add-form-group">
              <label htmlFor="employee-salary">
                Annual salary / Salary amount
              </label>

              <div className="add-form-input">
                <Wallet size={18} />

                <input
                  id="employee-salary"
                  name="salary"
                  type="number"
                  placeholder="Enter salary amount"
                  min="0.01"
                  step="0.01"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                />
              </div>

              <small>
                Enter the salary amount in Indian Rupees (₹).
              </small>
            </div>

            {error && (
              <div className="add-employee-error" role="alert">
                {error}
              </div>
            )}

            {success && (
              <div className="add-employee-success">
                <CheckCircle2 size={18} />
                Employee added successfully!
              </div>
            )}

            <div className="add-employee-form-actions">

              <button
                type="button"
                className="add-employee-cancel"
                onClick={() => navigate('/employees')}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="add-employee-submit"
                disabled={loading || success}
              >
                {loading ? (
                  'Saving...'
                ) : (
                  <>
                    <Save size={17} />
                    Save employee
                  </>
                )}
              </button>

            </div>

          </form>

          <div className="add-employee-form-footer">
            <ShieldCheck size={15} />
            Employee information is saved securely in your database.
          </div>

        </section>

      </div>

    </main>
  );
}

export default AddEmployee;
