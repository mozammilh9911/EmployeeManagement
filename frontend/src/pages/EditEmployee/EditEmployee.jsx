
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  UserRound,
  Mail,
  Building2,
  Wallet,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

import {
  getEmployeeById,
  updateEmployee
} from '../../services/employeeService';

import './EditEmployee.css';

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    salary: ''
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        setLoading(true);
        setError('');

        const employee = await getEmployeeById(id);

        setFormData({
          name: employee.name ?? '',
          email: employee.email ?? '',
          department: employee.department ?? '',
          salary: String(employee.salary ?? '')
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load employee details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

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
    setSuccess('');

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.department ||
      !formData.salary
    ) {
      setError('Please complete all fields.');
      return;
    }

    if (Number(formData.salary) <= 0) {
      setError('Salary must be greater than zero.');
      return;
    }

    try {
      setSaving(true);

      await updateEmployee(id, {
        name: formData.name.trim(),
        email: formData.email.trim(),
        department: formData.department,
        salary: Number(formData.salary)
      });

      setSuccess('Employee updated successfully!');

      setTimeout(() => {
        navigate('/employees');
      }, 1000);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to update employee. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="edit-employee-state">
        <RefreshCw className="edit-loader" size={30} />
        <p>Loading employee details...</p>
      </div>
    );
  }

  if (error && !formData.name && !formData.email) {
    return (
      <div className="edit-employee-state">
        <p className="edit-error">{error}</p>
        <Link to="/employees" className="edit-back-link">
          Back to Employees
        </Link>
      </div>
    );
  }

  return (
    <div className="edit-employee-page">

      <header className="edit-employee-topbar">
        <Link to="/employees" className="edit-back-link">
          <ArrowLeft size={18} />
          Back to Employees
        </Link>

        <div className="edit-secure-label">
          <ShieldCheck size={16} />
          Secure Workforce Management
        </div>
      </header>

      <main className="edit-employee-content">

        <section className="edit-employee-intro">
          <span className="edit-eyebrow">
            EMPLOYEE MANAGEMENT / EDIT
          </span>

          <h1>
            Refine your
            <span> workforce.</span>
          </h1>

          <p>
            Update employee information and keep your
            organization's records accurate and up to date.
          </p>

          <div className="edit-employee-id">
            <span>EMPLOYEE REFERENCE</span>
            <strong>EMP-{String(id).padStart(4, '0')}</strong>
          </div>
        </section>

        <section className="edit-employee-card">

          <div className="edit-card-heading">
            <div>
              <span>EMPLOYEE PROFILE</span>
              <h2>Edit Employee</h2>
              <p>Update the information below.</p>
            </div>

            <div className="edit-card-icon">
              <UserRound size={23} />
            </div>
          </div>

          {error && (
            <div className="edit-form-alert edit-form-error">
              {error}
            </div>
          )}

          {success && (
            <div className="edit-form-alert edit-form-success">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="edit-form-group">
              <label htmlFor="name">Full Name</label>

              <div className="edit-input-wrapper">
                <UserRound size={18} />

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter employee name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="edit-form-group">
              <label htmlFor="email">Email Address</label>

              <div className="edit-input-wrapper">
                <Mail size={18} />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="employee@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="edit-form-group">
              <label htmlFor="department">Department</label>

              <div className="edit-input-wrapper">
                <Building2 size={18} />

                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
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

            <div className="edit-form-group">
              <label htmlFor="salary">Annual Salary (INR)</label>

              <div className="edit-input-wrapper">
                <Wallet size={18} />

                <input
                  id="salary"
                  name="salary"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Enter salary"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="edit-submit-button"
              disabled={saving}
            >
              {saving ? (
                <>
                  <RefreshCw size={18} className="edit-loader" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Update Employee
                </>
              )}
            </button>

          </form>

          <div className="edit-card-footer">
            <ShieldCheck size={15} />
            Your changes are securely processed.
          </div>

        </section>

      </main>
    </div>
  );
}

export default EditEmployee;
