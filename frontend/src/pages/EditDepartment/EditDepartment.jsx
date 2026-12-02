
import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';

import {
  ArrowLeft,
  Building2,
  Layers3,
  Save,
  X,
  AlertCircle,
  RefreshCw
} from 'lucide-react';

import {
  getDepartmentById,
  updateDepartment
} from '../../services/departmentService';

import './EditDepartment.css';

function EditDepartment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        setLoading(true);
        setApiError('');

        const department = await getDepartmentById(id);

        setFormData({
          name: department.name || '',
          description: department.description || ''
        });
      } catch (error) {
        console.error('Fetch department error:', error);

        setApiError(
          error.response?.data?.message ||
          'Unable to load department details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDepartment();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ''
    }));

    setApiError('');
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Department name is required.';
    } else if (formData.name.trim().length > 100) {
      newErrors.name = 'Department name cannot exceed 100 characters.';
    }

    if (formData.description.length > 500) {
      newErrors.description = 'Description cannot exceed 500 characters.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    try {
      setSaving(true);
      setApiError('');

      await updateDepartment(id, {
        name: formData.name.trim(),
        description: formData.description.trim()
      });

      navigate('/departments');
    } catch (error) {
      console.error('Update department error:', error);

      setApiError(
        error.response?.data?.message ||
        'Unable to update department. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="edit-department-loading">
        <RefreshCw size={25} className="edit-department-spinner" />
        <p>Loading department details...</p>
      </div>
    );
  }

  return (
    <div className="edit-department-page">

      <div className="edit-department-header">

        <div>
          <div className="edit-department-eyebrow">
            <Layers3 size={15} />
            ORGANIZATION MANAGEMENT
          </div>

          <h1>
            Edit Department<span>.</span>
          </h1>

          <p>
            Update your department information and organizational details.
          </p>
        </div>

        <Link
          to="/departments"
          className="edit-department-back-btn"
        >
          <ArrowLeft size={17} />
          Back to Departments
        </Link>

      </div>

      <div className="edit-department-form-card">

        <div className="edit-department-card-heading">

          <div className="edit-department-heading-icon">
            <Building2 size={23} />
          </div>

          <div>
            <h2>Department Information</h2>
            <p>Modify the details below and save your changes.</p>
          </div>

        </div>

        {apiError && (
          <div className="edit-department-error">
            <AlertCircle size={18} />
            {apiError}
          </div>
        )}

        {!apiError && (
          <form onSubmit={handleSubmit}>

            <div className="edit-department-field">

              <label htmlFor="editDepartmentName">
                Department Name <span>*</span>
              </label>

              <input
                id="editDepartmentName"
                type="text"
                name="name"
                placeholder="Enter department name"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                className={errors.name ? 'field-error' : ''}
              />

              {errors.name && (
                <small className="edit-department-field-error">
                  {errors.name}
                </small>
              )}

            </div>

            <div className="edit-department-field">

              <label htmlFor="editDepartmentDescription">
                Description
              </label>

              <textarea
                id="editDepartmentDescription"
                name="description"
                placeholder="Describe the department's responsibilities..."
                value={formData.description}
                onChange={handleChange}
                maxLength={500}
                rows={5}
                className={errors.description ? 'field-error' : ''}
              />

              <div className="edit-department-character-count">
                {formData.description.length}/500 characters
              </div>

              {errors.description && (
                <small className="edit-department-field-error">
                  {errors.description}
                </small>
              )}

            </div>

            <div className="edit-department-form-actions">

              <button
                type="button"
                className="edit-department-cancel-btn"
                onClick={() => navigate('/departments')}
                disabled={saving}
              >
                <X size={17} />
                Cancel
              </button>

              <button
                type="submit"
                className="edit-department-submit-btn"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <span className="edit-department-button-spinner" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Save Changes
                  </>
                )}
              </button>

            </div>

          </form>
        )}

        {apiError && (
          <button
            className="edit-department-retry-btn"
            onClick={() => window.location.reload()}
          >
            <RefreshCw size={16} />
            Reload Department
          </button>
        )}

      </div>

    </div>
  );
}

export default EditDepartment;
