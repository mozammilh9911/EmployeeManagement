
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import {
  ArrowLeft,
  Building2,
  Layers3,
  Save,
  X,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

import { createDepartment } from '../../services/departmentService';

import './AddDepartment.css';

function AddDepartment() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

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
      setLoading(true);
      setApiError('');

      await createDepartment({
        name: formData.name.trim(),
        description: formData.description.trim()
      });

      navigate('/departments');
    } catch (error) {
      console.error('Create department error:', error);

      setApiError(
        error.response?.data?.message ||
        'Unable to create department. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-department-page">

      <div className="add-department-header">

        <div>
          <div className="add-department-eyebrow">
            <Layers3 size={15} />
            ORGANIZATION MANAGEMENT
          </div>

          <h1>
            Create Department<span>.</span>
          </h1>

          <p>
            Add a new department to your organization's structure.
          </p>
        </div>

        <Link
          to="/departments"
          className="add-department-back-btn"
        >
          <ArrowLeft size={17} />
          Back to Departments
        </Link>

      </div>

      <div className="add-department-layout">

        <div className="add-department-form-card">

          <div className="add-department-card-heading">

            <div className="add-department-heading-icon">
              <Building2 size={23} />
            </div>

            <div>
              <h2>Department Information</h2>
              <p>Enter the details for your new department.</p>
            </div>

          </div>

          {apiError && (
            <div className="add-department-error">
              <AlertCircle size={18} />
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="add-department-field">

              <label htmlFor="departmentName">
                Department Name <span>*</span>
              </label>

              <input
                id="departmentName"
                type="text"
                name="name"
                placeholder="e.g. Engineering"
                value={formData.name}
                onChange={handleChange}
                maxLength={100}
                className={errors.name ? 'field-error' : ''}
              />

              {errors.name && (
                <small className="add-department-field-error">
                  {errors.name}
                </small>
              )}

            </div>

            <div className="add-department-field">

              <label htmlFor="departmentDescription">
                Description
              </label>

              <textarea
                id="departmentDescription"
                name="description"
                placeholder="Describe the department's responsibilities..."
                value={formData.description}
                onChange={handleChange}
                maxLength={500}
                rows={5}
                className={errors.description ? 'field-error' : ''}
              />

              <div className="add-department-character-count">
                {formData.description.length}/500 characters
              </div>

              {errors.description && (
                <small className="add-department-field-error">
                  {errors.description}
                </small>
              )}

            </div>

            <div className="add-department-form-actions">

              <button
                type="button"
                className="add-department-cancel-btn"
                onClick={() => navigate('/departments')}
                disabled={loading}
              >
                <X size={17} />
                Cancel
              </button>

              <button
                type="submit"
                className="add-department-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="add-department-spinner" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    Create Department
                  </>
                )}
              </button>

            </div>

          </form>

        </div>

        <div className="add-department-info-card">

          <div className="add-department-info-icon">
            <CheckCircle2 size={24} />
          </div>

          <h3>Build your organization</h3>

          <p>
            Departments help organize employees into teams and provide
            a clearer view of your organization's structure.
          </p>

          <div className="add-department-info-divider" />

          <div className="add-department-info-point">
            <CheckCircle2 size={16} />
            Organize your workforce
          </div>

          <div className="add-department-info-point">
            <CheckCircle2 size={16} />
            Track department headcount
          </div>

          <div className="add-department-info-point">
            <CheckCircle2 size={16} />
            Manage teams efficiently
          </div>

        </div>

      </div>

    </div>
  );
}

export default AddDepartment;
