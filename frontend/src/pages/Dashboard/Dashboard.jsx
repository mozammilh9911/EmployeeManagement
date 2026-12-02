
import { useCallback, useEffect, useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';

import {
  LayoutDashboard,
  Users,
  UserPlus,
  Building2,
  ChartNoAxesCombined,
  Bell,
  Search,
  ChevronDown,
  ArrowUpRight,
  MoreHorizontal,
  BriefcaseBusiness,
  Wallet,
  Clock3,
  CalendarDays,
  LogOut,
  Sparkles,
  RefreshCw,
  TrendingUp,
  IndianRupee
} from 'lucide-react';

import { useAuth } from '../../context/AuthContext';
import { getEmployees } from '../../services/employeeService';

import './Dashboard.css';

const navigationItems = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
      { label: 'Employees', icon: Users, path: '/employees' },
      { label: 'Departments', icon: Building2, path: '/departments' }
    ]
  },
  {
    title: 'MANAGEMENT',
    items: [
      { label: 'Attendance', icon: Clock3, path: '/attendance' },
      { label: 'Payroll', icon: Wallet, path: '/payroll' },
      { label: 'Reports', icon: ChartNoAxesCombined, path: '/reports' }
    ]
  }
];

const avatarColors = ['blue', 'purple', 'cyan', 'pink', 'orange'];

const departmentColors = [
  '#6385ff',
  '#9b72ff',
  '#4bd8e8',
  '#f5a66f',
  '#f472b6',
  '#65dca7',
  '#eab308',
  '#fb7185'
];

const chartMonths = [
  'Jan', 'Feb', 'Mar', 'Apr',
  'May', 'Jun', 'Jul', 'Aug',
  'Sep', 'Oct', 'Nov', 'Dec'
];

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch employees from the ASP.NET Core API
  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getEmployees();

      setEmployees(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Employee loading error:', err);

      if (err.response?.status === 401) {
        setError('Your session has expired. Please log in again.');
      } else {
        setError(
          err.response?.data?.message ||
          'Unable to load employees. Please check your API connection.'
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const username = user?.username || 'User';
  const firstName = username.split(' ')[0];

  // Calculate actual database statistics
  const totalEmployees = employees.length;

  const departments = [
    ...new Set(
      employees
        .map((employee) => employee.department)
        .filter(Boolean)
    )
  ];

  const totalSalary = employees.reduce(
    (total, employee) => total + Number(employee.salary || 0),
    0
  );

  const averageSalary =
    totalEmployees > 0 ? totalSalary / totalEmployees : 0;

  const departmentCounts = departments.map((department) => ({
    name: department,
    count: employees.filter(
      (employee) => employee.department === department
    ).length
  }));

  const departmentTotal = departmentCounts.reduce(
    (total, department) => total + department.count,
    0
  );

  // Build dynamic department donut chart
  let currentPercentage = 0;

  const departmentGradient = departmentCounts.length
    ? `conic-gradient(${departmentCounts.map((department, index) => {
        const percentage =
          (department.count / departmentTotal) * 100;

        const start = currentPercentage;
        currentPercentage += percentage;

        return `${departmentColors[index % departmentColors.length]} ${start}% ${currentPercentage}%`;
      }).join(', ')})`
    : '#27334d';

  const employeeInitials = (name) => {
    return (name || 'U')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  };

  // Sort by ID descending as a practical directory preview.
  // This is not a verified joining-date-based recent list.
  const directoryPreview = [...employees]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 5);

  return (
    <main className="dashboard-page">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">

        <div className="dashboard-logo">
          <div className="dashboard-logo-icon">
            <Users size={23} />
          </div>

          <span>
            Nexus<span>HR</span>
          </span>
        </div>

        <div className="sidebar-workspace">
          <div className="workspace-avatar">N</div>

          <div className="workspace-details">
            <strong>Nexus Workspace</strong>
            <span>Enterprise Plan</span>
          </div>

          <ChevronDown size={16} />
        </div>

        <nav className="dashboard-navigation">

          {navigationItems.map((section) => (
            <div className="navigation-section" key={section.title}>

              <p className="navigation-heading">
                {section.title}
              </p>

              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.label}
                    to={item.path}
                    end
                    className={({ isActive }) =>
                      `navigation-link ${isActive ? 'active' : ''}`
                    }
                  >
                    <Icon size={19} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}

            </div>
          ))}

        </nav>

        <div className="sidebar-bottom">

          <div className="sidebar-upgrade">

            <div className="upgrade-icon">
              <Sparkles size={18} />
            </div>

            <h4>Unlock more power</h4>

            <p>
              Explore advanced workforce analytics and insights.
            </p>

            <button type="button">
              Explore features
              <ArrowUpRight size={15} />
            </button>

          </div>

          <button
            type="button"
            className="sidebar-logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            <span>Sign out</span>
          </button>

        </div>

      </aside>

      {/* Main content */}
      <section className="dashboard-main">

        {/* Topbar */}
        <header className="dashboard-topbar">

          <div className="topbar-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search anything..."
            />

            <kbd>⌘ K</kbd>
          </div>

          <div className="topbar-actions">

            <button
              type="button"
              className="topbar-icon-button"
              aria-label="Calendar"
            >
              <CalendarDays size={19} />
            </button>

            <button
              type="button"
              className="topbar-icon-button notification-button"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span></span>
            </button>

            <div className="topbar-divider"></div>

            <div className="topbar-profile">

              <div className="profile-avatar">
                {firstName.charAt(0).toUpperCase()}
              </div>

              <div className="profile-details">
                <strong>{username}</strong>
                <span>Administrator</span>
              </div>

              <ChevronDown size={16} />

            </div>

          </div>

        </header>

        {/* Dashboard content */}
        <div className="dashboard-content">

          {/* Heading */}
          <div className="dashboard-heading">

            <div>

              <div className="dashboard-greeting">
                <Sparkles size={16} />
                YOUR WORKSPACE AT A GLANCE
              </div>

              <h1>
                Good day, <span>{firstName}.</span>
              </h1>

              <p>
                Here's what's happening across your organization today.
              </p>

            </div>

            <button
              type="button"
              className="dashboard-primary-button"
              onClick={() => navigate('/employees/add')}
            >
              <UserPlus size={18} />
              Add employee
            </button>

          </div>

          {/* API error */}
          {error && (
            <div className="login-error" role="alert">
              {error}
              {error.includes('session has expired') && (
                <button onClick={handleLogout}>
                  Log in again
                </button>
              )}
            </div>
          )}

          {/* Statistics */}
          <div className="dashboard-stats-grid">

            <div className="stat-card">
              <div className="stat-card-top">
                <div className="stat-icon stat-icon-blue">
                  <Users size={21} />
                </div>
                <MoreHorizontal size={20} />
              </div>

              <p>Total employees</p>

              <div className="stat-value-row">
                <h2>{loading ? '...' : totalEmployees}</h2>
                <TrendingUp size={17} />
              </div>

              <span className="stat-caption">
                Live database records
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <div className="stat-icon stat-icon-purple">
                  <BriefcaseBusiness size={21} />
                </div>
                <MoreHorizontal size={20} />
              </div>

              <p>Departments</p>

              <div className="stat-value-row">
                <h2>{loading ? '...' : departments.length}</h2>
              </div>

              <span className="stat-caption">
                Unique employee departments
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <div className="stat-icon stat-icon-cyan">
                  <IndianRupee size={21} />
                </div>
                <MoreHorizontal size={20} />
              </div>

              <p>Combined salaries</p>

              <div className="stat-value-row">
                <h2>
                  {loading ? '...' : formatCurrency(totalSalary)}
                </h2>
              </div>

              <span className="stat-caption">
                Sum of recorded salaries
              </span>
            </div>

            <div className="stat-card">
              <div className="stat-card-top">
                <div className="stat-icon stat-icon-orange">
                  <Wallet size={21} />
                </div>
                <MoreHorizontal size={20} />
              </div>

              <p>Average salary</p>

              <div className="stat-value-row">
                <h2>
                  {loading ? '...' : formatCurrency(averageSalary)}
                </h2>
              </div>

              <span className="stat-caption">
                Average per employee
              </span>
            </div>

          </div>

          {/* Analytics */}
          <div className="dashboard-analytics-grid">

            {/* Workforce overview */}
            <div className="dashboard-panel workforce-panel">

              <div className="panel-heading">

                <div>
                  <h3>Workforce overview</h3>
                  <p>Illustrative monthly workforce trend</p>
                </div>

                <button
                  type="button"
                  className="panel-filter"
                  onClick={fetchEmployees}
                  disabled={loading}
                >
                  <RefreshCw
                    size={14}
                    className={loading ? 'dashboard-refresh-spin' : ''}
                  />
                  Refresh data
                </button>

              </div>

              <div className="workforce-chart">

                <div className="chart-y-axis">
                  <span>300</span>
                  <span>225</span>
                  <span>150</span>
                  <span>75</span>
                  <span>0</span>
                </div>

                <div className="chart-content">

                  <div className="chart-grid-lines">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div className="chart-bars">

                    {[
                      36, 43, 40, 52, 48, 61,
                      56, 68, 72, 79, 86, 94
                    ].map((height, index) => (
                      <div
                        className="chart-bar-column"
                        key={index}
                      >

                        <div
                          className={`chart-bar ${
                            index === 11 ? 'current' : ''
                          }`}
                          style={{ height: `${height}%` }}
                        ></div>

                        <span>{chartMonths[index]}</span>

                      </div>
                    ))}

                  </div>

                </div>

              </div>

              <div className="chart-legend">
                <span className="legend-dot"></span>
                Illustrative data — joining dates not yet tracked
              </div>

            </div>

            {/* Department distribution */}
            <div className="dashboard-panel department-panel">

              <div className="panel-heading">

                <div>
                  <h3>Department distribution</h3>
                  <p>Actual employees by department</p>
                </div>

                <MoreHorizontal size={21} />

              </div>

              <div className="department-chart">

                <div
                  className="department-donut"
                  style={{ background: departmentGradient }}
                >

                  <div className="donut-center">
                    <strong>
                      {loading ? '...' : totalEmployees}
                    </strong>
                    <span>Employees</span>
                  </div>

                </div>

              </div>

              <div className="department-legend">

                {departmentCounts.length > 0 ? (
                  departmentCounts.map((department, index) => (
                    <div key={department.name}>

                      <span
                        className="department-dot"
                        style={{
                          backgroundColor:
                            departmentColors[
                              index % departmentColors.length
                            ]
                        }}
                      ></span>

                      <span>{department.name}</span>

                      <strong>
                        {Math.round(
                          (department.count / departmentTotal) * 100
                        )}%
                      </strong>

                    </div>
                  ))
                ) : (
                  <p>
                    {loading
                      ? 'Loading departments...'
                      : 'No department records available.'}
                  </p>
                )}

              </div>

            </div>

          </div>

          {/* Employee directory preview */}
          <div className="dashboard-panel employees-panel">

            <div className="panel-heading employee-panel-heading">

              <div>
                <h3>Employee directory</h3>
                <p>
                  Latest employee IDs from your database
                </p>
              </div>

              <button
                type="button"
                className="panel-view-all"
                onClick={() => navigate('/employees')}
              >
                View all
                <ArrowUpRight size={16} />
              </button>

            </div>

            <div className="employee-table-wrapper">

              <table className="employee-table">

                <thead>
                  <tr>
                    <th>EMPLOYEE</th>
                    <th>EMAIL</th>
                    <th>DEPARTMENT</th>
                    <th>SALARY</th>
                  </tr>
                </thead>

                <tbody>

                  {loading ? (
                    <tr>
                      <td colSpan="4">
                        Loading employee records...
                      </td>
                    </tr>
                  ) : employees.length === 0 ? (
                    <tr>
                      <td colSpan="4">
                        No employees found in the database.
                      </td>
                    </tr>
                  ) : (
                    directoryPreview.map((employee, index) => (
                      <tr key={employee.id}>

                        <td>
                          <div className="employee-name-cell">

                            <div
                              className={`employee-avatar avatar-${
                                avatarColors[
                                  index % avatarColors.length
                                ]
                              }`}
                            >
                              {employeeInitials(employee.name)}
                            </div>

                            <div>
                              <strong>{employee.name}</strong>
                              <span>
                                Employee ID: #{employee.id}
                              </span>
                            </div>

                          </div>
                        </td>

                        <td>{employee.email}</td>
                        <td>{employee.department}</td>

                        <td>
                          {formatCurrency(Number(employee.salary || 0))}
                        </td>

                      </tr>
                    ))
                  )}

                </tbody>

              </table>

            </div>

          </div>

          <footer className="dashboard-footer">
            <span>© 2026 NexusHR. All rights reserved.</span>
            <span>
              Designed for smarter workforce management.
            </span>
          </footer>

        </div>

      </section>

    </main>
  );
}

export default Dashboard;
