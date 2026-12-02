
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  UserRound,
  Mail,
  Building2,
  Wallet,
  ShieldCheck,
  Hash,
  RefreshCw,
  Pencil
} from 'lucide-react';

import { getEmployeeById } from '../../services/employeeService';

import './ViewEmployee.css';

function ViewEmployee() {
  const { id } = useParams();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getEmployeeById(id);
        setEmployee(data);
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

  const formatSalary = (salary) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(salary || 0);

  if (loading) {
    return (
      <div className="view-employee-state">
        <RefreshCw className="view-loader" size={30} />
        <p>Loading employee profile...</p>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="view-employee-state">
        <p className="view-error">
          {error || 'Employee not found.'}
        </p>

        <Link to="/employees" className="view-back-link">
          <ArrowLeft size={17} />
          Back to Employees
        </Link>
      </div>
    );
  }

  const initials = employee.name
    ?.split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="view-employee-page">

      <header className="view-employee-topbar">
        <Link to="/employees" className="view-back-link">
          <ArrowLeft size={18} />
          Back to Employees
        </Link>

        <div className="view-secure-label">
          <ShieldCheck size={16} />
          Secure Employee Profile
        </div>
      </header>

      <main className="view-employee-content">

        <div className="view-employee-heading">
          <span className="view-eyebrow">
            WORKFORCE MANAGEMENT / PROFILE
          </span>

          <h1>Employee Profile</h1>

          <p>
            View employee information and workforce details.
          </p>
        </div>

        <section className="view-profile-card">

          <div className="view-profile-banner">
            <div className="view-profile-avatar">
              {initials || <UserRound size={35} />}
            </div>

            <div className="view-profile-identity">
              <span>EMPLOYEE PROFILE</span>
              <h2>{employee.name}</h2>
              <p>{employee.department}</p>
            </div>

            <Link
              to={`/employees/edit/${employee.id}`}
              className="view-edit-button"
            >
              <Pencil size={16} />
              Edit Profile
            </Link>
          </div>

          <div className="view-profile-body">

            <div className="view-section-heading">
              <div>
                <span>PERSONAL INFORMATION</span>
                <h3>Employee Details</h3>
              </div>

              <div className="view-status">
                <span />
                Profile Available
              </div>
            </div>

            <div className="view-details-grid">

              <div className="view-detail-item">
                <div className="view-detail-icon">
                  <Hash size={19} />
                </div>

                <div>
                  <span>Employee ID</span>
                  <strong>
                    EMP-{String(employee.id).padStart(4, '0')}
                  </strong>
                </div>
              </div>

              <div className="view-detail-item">
                <div className="view-detail-icon">
                  <UserRound size={19} />
                </div>

                <div>
                  <span>Full Name</span>
                  <strong>{employee.name}</strong>
                </div>
              </div>

              <div className="view-detail-item">
                <div className="view-detail-icon">
                  <Mail size={19} />
                </div>

                <div>
                  <span>Email Address</span>
                  <strong>{employee.email}</strong>
                </div>
              </div>

              <div className="view-detail-item">
                <div className="view-detail-icon">
                  <Building2 size={19} />
                </div>

                <div>
                  <span>Department</span>
                  <strong>{employee.department}</strong>
                </div>
              </div>

              <div className="view-detail-item view-salary-detail">
                <div className="view-detail-icon">
                  <Wallet size={19} />
                </div>

                <div>
                  <span>Salary</span>
                  <strong>{formatSalary(employee.salary)}</strong>
                </div>
              </div>

            </div>

          </div>

          <div className="view-profile-footer">
            <ShieldCheck size={16} />
            Employee information retrieved securely from the database.
          </div>

        </section>

      </main>
    </div>
  );
}

export default ViewEmployee;
