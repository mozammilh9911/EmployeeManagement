
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Plus,
  Users,
  RefreshCw,
  Eye,
  Pencil,
  Trash2,
  Mail,
  Building2,
  Wallet,
  X
} from 'lucide-react';

import {
  getEmployees,
  deleteEmployee
} from '../../services/employeeService';

import './Employees.css';

function Employees() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [deletingId, setDeletingId] = useState(null);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getEmployees();
      setEmployees(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load employee records. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const departments = [
    'All',
    ...new Set(employees.map((employee) => employee.department))
  ];

  const filteredEmployees = employees.filter((employee) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      employee.name?.toLowerCase().includes(searchValue) ||
      employee.email?.toLowerCase().includes(searchValue) ||
      employee.department?.toLowerCase().includes(searchValue);

    const matchesDepartment =
      department === 'All' ||
      employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  const handleDelete = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${name}?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      await deleteEmployee(id);

      setEmployees((previous) =>
        previous.filter((employee) => employee.id !== id)
      );
    } catch (err) {
      alert(
        err.response?.data?.message ||
        'Unable to delete employee.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  const formatSalary = (salary) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(salary || 0);

  return (
    <div className="employees-page">
      <div className="employees-header">
        <div>
          <span className="employees-eyebrow">
            WORKFORCE MANAGEMENT
          </span>

          <h1>Employees</h1>

          <p>
            Manage your people, teams and workforce information.
          </p>
        </div>

        <button
          className="employee-add-button"
          onClick={() => navigate('/employees/add')}
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      <div className="employee-summary">
        <div className="employee-summary-icon">
          <Users size={23} />
        </div>

        <div>
          <span>Total Employees</span>
          <h2>{employees.length}</h2>
        </div>
      </div>

      <div className="employees-toolbar">
        <div className="employee-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search employees, email or department..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {search && (
            <button onClick={() => setSearch('')}>
              <X size={16} />
            </button>
          )}
        </div>

        <select
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
        >
          {departments.map((item) => (
            <option key={item} value={item}>
              {item === 'All' ? 'All Departments' : item}
            </option>
          ))}
        </select>

        <button
          className="employee-refresh-button"
          onClick={fetchEmployees}
          disabled={loading}
          title="Refresh employees"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="employees-table-card">
        <div className="employees-table-heading">
          <div>
            <h3>Employee Directory</h3>
            <p>
              {filteredEmployees.length} employees found
            </p>
          </div>
        </div>

        {loading ? (
          <div className="employees-state">
            <RefreshCw className="employee-loader" size={28} />
            <p>Loading employee records...</p>
          </div>
        ) : error ? (
          <div className="employees-state employee-error">
            <p>{error}</p>
            <button onClick={fetchEmployees}>Try Again</button>
          </div>
        ) : filteredEmployees.length === 0 ? (
          <div className="employees-state">
            <Users size={35} />
            <h3>No employees found</h3>
            <p>Try changing your search or department filter.</p>
          </div>
        ) : (
          <div className="employees-table-wrapper">
            <table className="employees-table">
              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>EMAIL ADDRESS</th>
                  <th>DEPARTMENT</th>
                  <th>SALARY</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>
                      <div className="employee-name-cell">
                        <div className="employee-avatar">
                          {employee.name?.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <strong>{employee.name}</strong>
                          <span>EMP-{String(employee.id).padStart(4, '0')}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="employee-email">
                        <Mail size={14} />
                        {employee.email}
                      </span>
                    </td>

                    <td>
                      <span className="employee-department">
                        <Building2 size={14} />
                        {employee.department}
                      </span>
                    </td>

                    <td>
                      <span className="employee-salary">
                        <Wallet size={14} />
                        {formatSalary(employee.salary)}
                      </span>
                    </td>

                    <td>
                      <div className="employee-actions">
                        <button
                          title="View employee"
                          onClick={() =>
                            navigate(`/employees/${employee.id}`)
                          }
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          title="Edit employee"
                          onClick={() =>
                            navigate(`/employees/edit/${employee.id}`)
                          }
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          title="Delete employee"
                          className="employee-delete-action"
                          disabled={deletingId === employee.id}
                          onClick={() =>
                            handleDelete(employee.id, employee.name)
                          }
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Employees;
