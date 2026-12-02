
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Search,
  Plus,
  Building2,
  Users,
  RefreshCw,
  Pencil,
  Trash2,
  X,
  Layers3,
  ArrowUpRight,
  AlertCircle
} from 'lucide-react';

import {
  getDepartments,
  deleteDepartment
} from '../../services/departmentService';

import './Departments.css';

function Departments() {
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchDepartments = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getDepartments();

      setDepartments(data);
    } catch (err) {
      console.error('Department fetch error:', err);

      setError(
        err.response?.data?.message ||
        'Unable to load departments. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  const filteredDepartments = useMemo(() => {
    return departments.filter((department) =>
      `${department.name} ${department.description}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [departments, searchTerm]);

  const totalEmployees = departments.reduce(
    (total, department) => total + department.employeeCount,
    0
  );

  const handleDelete = async (department) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${department.name}?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(department.id);

      await deleteDepartment(department.id);

      setDepartments((previous) =>
        previous.filter((item) => item.id !== department.id)
      );
    } catch (err) {
      console.error('Department delete error:', err);

      alert(
        err.response?.data?.message ||
        'Unable to delete department.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (id) => {
    navigate(`/departments/edit/${id}`);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-IN').format(value);
  };

  return (
    <div className="departments-page">

      {/* Page Header */}
      <div className="departments-header">

        <div>
          <div className="departments-eyebrow">
            <Layers3 size={15} />
            ORGANIZATION MANAGEMENT
          </div>

          <h1>
            Departments<span>.</span>
          </h1>

          <p>
            Manage your organizational structure and workforce distribution.
          </p>
        </div>

        <div className="departments-header-actions">

          <button
            className="departments-refresh-btn"
            onClick={fetchDepartments}
            disabled={loading}
          >
            <RefreshCw
              size={17}
              className={loading ? 'department-spin' : ''}
            />
            Refresh
          </button>

          <button
            className="departments-add-btn"
            onClick={() => navigate('/departments/add')}
          >
            <Plus size={18} />
            Add Department
          </button>

        </div>

      </div>

      {/* Statistics */}
      <div className="department-stats-grid">

        <div className="department-stat-card">
          <div className="department-stat-icon blue">
            <Building2 size={21} />
          </div>

          <div>
            <span>Total Departments</span>
            <h2>{formatNumber(departments.length)}</h2>
            <small>Active organizational units</small>
          </div>

          <ArrowUpRight className="department-stat-arrow" size={19} />
        </div>

        <div className="department-stat-card">
          <div className="department-stat-icon violet">
            <Users size={21} />
          </div>

          <div>
            <span>Total Employees</span>
            <h2>{formatNumber(totalEmployees)}</h2>
            <small>Across listed departments</small>
          </div>

          <ArrowUpRight className="department-stat-arrow" size={19} />
        </div>

        <div className="department-stat-card">
          <div className="department-stat-icon cyan">
            <Layers3 size={21} />
          </div>

          <div>
            <span>Average Team Size</span>
            <h2>
              {departments.length
                ? (totalEmployees / departments.length).toFixed(1)
                : '0.0'}
            </h2>
            <small>Employees per department</small>
          </div>

          <ArrowUpRight className="department-stat-arrow" size={19} />
        </div>

      </div>

      {/* Department Directory */}
      <div className="departments-content">

        <div className="departments-toolbar">

          <div>
            <h2>Department Directory</h2>
            <p>
              Explore and manage your organization's departments.
            </p>
          </div>

          <div className="departments-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search departments..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

        </div>

        {error && (
          <div className="departments-error">
            <AlertCircle size={18} />
            {error}
            <button onClick={fetchDepartments}>Retry</button>
          </div>
        )}

        {loading ? (
          <div className="departments-loading">
            <RefreshCw size={25} className="department-spin" />
            <p>Loading departments...</p>
          </div>
        ) : filteredDepartments.length === 0 ? (

          <div className="departments-empty">

            <div className="departments-empty-icon">
              <Building2 size={34} />
            </div>

            <h3>
              {searchTerm
                ? 'No matching departments'
                : 'No departments yet'}
            </h3>

            <p>
              {searchTerm
                ? 'Try a different search term.'
                : 'Create your first department to organize your workforce.'}
            </p>

            {!searchTerm && (
              <button
                className="departments-add-btn"
                onClick={() => navigate('/departments/add')}
              >
                <Plus size={17} />
                Create Department
              </button>
            )}

          </div>

        ) : (

          <div className="departments-table-wrapper">

            <table className="departments-table">

              <thead>
                <tr>
                  <th>DEPARTMENT</th>
                  <th>DESCRIPTION</th>
                  <th>TEAM SIZE</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>

                {filteredDepartments.map((department) => (

                  <tr key={department.id}>

                    <td>
                      <div className="department-name-cell">

                        <div className="department-row-icon">
                          <Building2 size={19} />
                        </div>

                        <div>
                          <strong>{department.name}</strong>
                          <small>DEP-{String(department.id).padStart(3, '0')}</small>
                        </div>

                      </div>
                    </td>

                    <td>
                      <span className="department-description">
                        {department.description || 'No description provided'}
                      </span>
                    </td>

                    <td>
                      <div className="department-team-count">
                        <Users size={16} />
                        {department.employeeCount}
                        <span>employees</span>
                      </div>
                    </td>

                    <td>
                      <span className="department-status">
                        <span className="department-status-dot" />
                        Active
                      </span>
                    </td>

                    <td>
                      <div className="department-actions">

                        <button
                          title="Edit department"
                          onClick={() => handleEdit(department.id)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          title="Delete department"
                          className="department-delete-btn"
                          disabled={deletingId === department.id}
                          onClick={() => handleDelete(department)}
                        >
                          {deletingId === department.id ? (
                            <RefreshCw size={16} className="department-spin" />
                          ) : (
                            <Trash2 size={16} />
                          )}
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

        {!loading && filteredDepartments.length > 0 && (
          <div className="departments-table-footer">
            Showing {filteredDepartments.length} of {departments.length} departments
          </div>
        )}

      </div>

    </div>
  );
}

export default Departments;
