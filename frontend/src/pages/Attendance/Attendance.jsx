
import { useCallback, useEffect, useMemo, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  Wallet,
  ChartNoAxesCombined,
  Search,
  Bell,
  CalendarDays,
  Plus,
  RefreshCw,
  MoreHorizontal,
  Clock3,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Timer,
  Pencil,
  Trash2,
  LogOut,
  ChevronDown,
  Sparkles
} from 'lucide-react';

import {
  getAttendance,
  deleteAttendance
} from '../../services/attendanceService';

import './Attendance.css';

function Attendance() {
  const navigate = useNavigate();

  const [records, setRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const navigationItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Employees', path: '/employees', icon: Users },
    { label: 'Departments', path: '/departments', icon: Building2 },
    { label: 'Attendance', path: '/attendance', icon: CalendarCheck },
    { label: 'Payroll', path: '/payroll', icon: Wallet },
    { label: 'Reports', path: '/reports', icon: ChartNoAxesCombined }
  ];

  const fetchAttendance = useCallback(async () => {
    try {
      setError('');
      const data = await getAttendance();
      setRecords(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Attendance loading error:', err);
      setError(
        err.response?.data?.message ||
        'Unable to load attendance records. Please try again.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchAttendance();
  }, [fetchAttendance]);

  const today = new Date().toLocaleDateString('en-CA');

  const todayRecords = useMemo(
    () => records.filter(
      record => String(record.attendanceDate).slice(0, 10) === today
    ),
    [records, today]
  );

  const statistics = useMemo(() => ({
    total: todayRecords.length,
    present: todayRecords.filter(r => r.status === 'Present').length,
    absent: todayRecords.filter(r => r.status === 'Absent').length,
    late: todayRecords.filter(r => r.status === 'Late').length,
    halfDay: todayRecords.filter(r => r.status === 'Half-day').length
  }), [todayRecords]);

  const filteredRecords = useMemo(() => {
    return records.filter(record => {
      const employeeName = record.employeeName || '';
      const employeeId = String(record.employeeId || '');

      const matchesSearch =
        employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employeeId.includes(searchTerm);

      const matchesStatus =
        statusFilter === 'All' || record.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [records, searchTerm, statusFilter]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchAttendance();
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this attendance record?'
    );

    if (!confirmed) return;

    try {
      await deleteAttendance(id);
      setRecords(previous => previous.filter(record => record.id !== id));
    } catch (err) {
      console.error('Delete attendance error:', err);
      alert(
        err.response?.data?.message ||
        'Unable to delete attendance record.'
      );
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    navigate('/login');
  };

  const formatDate = (date) => {
    if (!date) return '—';

    return new Date(`${String(date).slice(0, 10)}T00:00:00`)
      .toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
  };

  const formatTime = (time) => {
    if (!time) return '—';

    const [hours, minutes] = String(time).split(':');
    const date = new Date();
    date.setHours(Number(hours), Number(minutes), 0);

    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Present':
        return <CheckCircle2 size={15} />;
      case 'Absent':
        return <XCircle size={15} />;
      case 'Late':
        return <AlertCircle size={15} />;
      case 'Half-day':
        return <Timer size={15} />;
      default:
        return <Clock3 size={15} />;
    }
  };

  return (
    <div className="attendance-page">

      {/* Sidebar */}
      <aside className="attendance-sidebar">
        <div className="attendance-brand">
          <div className="attendance-brand-icon">
            <Sparkles size={22} />
          </div>

          <div>
            <h2>Nexus<span>HR</span></h2>
            <p>WORKFORCE PLATFORM</p>
          </div>
        </div>

        <div className="attendance-workspace">
          <div className="attendance-workspace-icon">N</div>

          <div>
            <strong>Nexus Workspace</strong>
            <span>Enterprise Plan</span>
          </div>

          <ChevronDown size={16} />
        </div>

        <div className="attendance-nav-section">
          <span className="attendance-nav-heading">WORKSPACE</span>

          <nav className="attendance-navigation">
            {navigationItems.map(item => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `attendance-nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  <Icon size={19} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="attendance-sidebar-bottom">
          <div className="attendance-upgrade-card">
            <Sparkles size={20} />
            <h4>Unlock your potential</h4>
            <p>Explore advanced workforce insights and analytics.</p>
            <button type="button">Explore features</button>
          </div>

          <button
            className="attendance-logout"
            onClick={handleLogout}
            type="button"
          >
            <LogOut size={18} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="attendance-main">

        {/* Topbar */}
        <header className="attendance-topbar">
          <div className="attendance-breadcrumb">
            <span>Workspace</span>
            <span>/</span>
            <strong>Attendance</strong>
          </div>

          <div className="attendance-topbar-actions">
            <div className="attendance-topbar-search">
              <Search size={17} />
              <input
                type="text"
                placeholder="Search anything..."
                aria-label="Search attendance"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
              <kbd>⌘ K</kbd>
            </div>

            <button
              type="button"
              className="attendance-icon-button"
              aria-label="Calendar"
            >
              <CalendarDays size={19} />
            </button>

            <button
              type="button"
              className="attendance-icon-button attendance-notification"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span />
            </button>

            <div className="attendance-profile">
              <div className="attendance-avatar">A</div>
              <div>
                <strong>Administrator</strong>
                <span>HR Manager</span>
              </div>
              <ChevronDown size={15} />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <section className="attendance-content">

          <div className="attendance-page-heading">
            <div>
              <div className="attendance-eyebrow">
                <span className="attendance-eyebrow-dot" />
                WORKFORCE MANAGEMENT
              </div>

              <h1>Attendance <span>Overview</span></h1>

              <p>
                Monitor attendance, track working hours and manage
                your workforce activity.
              </p>
            </div>

            <div className="attendance-heading-actions">
              <button
                type="button"
                className="attendance-secondary-button"
                onClick={handleRefresh}
                disabled={refreshing}
              >
                <RefreshCw
                  size={17}
                  className={refreshing ? 'attendance-spinning' : ''}
                />
                Refresh
              </button>

              <button
                type="button"
                className="attendance-primary-button"
                onClick={() => navigate('/attendance/add')}
              >
                <Plus size={18} />
                Add Attendance
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="attendance-stats-grid">

            <div className="attendance-stat-card">
              <div className="attendance-stat-top">
                <span>Total Records Today</span>
                <div className="attendance-stat-icon blue">
                  <Users size={20} />
                </div>
              </div>
              <h2>{statistics.total}</h2>
              <p>Attendance entries for today</p>
            </div>

            <div className="attendance-stat-card">
              <div className="attendance-stat-top">
                <span>Present</span>
                <div className="attendance-stat-icon green">
                  <CheckCircle2 size={20} />
                </div>
              </div>
              <h2>{statistics.present}</h2>
              <p>Employees marked present today</p>
            </div>

            <div className="attendance-stat-card">
              <div className="attendance-stat-top">
                <span>Absent</span>
                <div className="attendance-stat-icon red">
                  <XCircle size={20} />
                </div>
              </div>
              <h2>{statistics.absent}</h2>
              <p>Employees marked absent today</p>
            </div>

            <div className="attendance-stat-card">
              <div className="attendance-stat-top">
                <span>Late Arrivals</span>
                <div className="attendance-stat-icon orange">
                  <AlertCircle size={20} />
                </div>
              </div>
              <h2>{statistics.late}</h2>
              <p>Employees arriving late today</p>
            </div>

            <div className="attendance-stat-card">
              <div className="attendance-stat-top">
                <span>Half-day</span>
                <div className="attendance-stat-icon violet">
                  <Timer size={20} />
                </div>
              </div>
              <h2>{statistics.halfDay}</h2>
              <p>Employees on half-day today</p>
            </div>

          </div>

          {/* Attendance Table */}
          <div className="attendance-table-card">

            <div className="attendance-table-heading">
              <div>
                <h2>Attendance Records</h2>
                <p>View and manage employee attendance history.</p>
              </div>

              <div className="attendance-table-controls">
                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  aria-label="Filter by attendance status"
                >
                  <option value="All">All Status</option>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                  <option value="Half-day">Half-day</option>
                </select>
              </div>
            </div>

            {error && (
              <div className="attendance-error">
                <AlertCircle size={18} />
                {error}
                <button type="button" onClick={fetchAttendance}>
                  Try again
                </button>
              </div>
            )}

            <div className="attendance-table-wrapper">
              <table className="attendance-table">
                <thead>
                  <tr>
                    <th>EMPLOYEE</th>
                    <th>DATE</th>
                    <th>CHECK IN</th>
                    <th>CHECK OUT</th>
                    <th>STATUS</th>
                    <th>NOTES</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="7" className="attendance-empty">
                        <RefreshCw
                          size={22}
                          className="attendance-spinning"
                        />
                        <span>Loading attendance records...</span>
                      </td>
                    </tr>
                  ) : filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="attendance-empty">
                        <CalendarCheck size={30} />
                        <strong>No attendance records found</strong>
                        <span>
                          Try changing your search or status filter.
                        </span>
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map(record => (
                      <tr key={record.id}>
                        <td>
                          <div className="attendance-employee-cell">
                            <div className="attendance-employee-avatar">
                              {(record.employeeName || 'E')
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <div>
                              <strong>
                                {record.employeeName || 'Unknown Employee'}
                              </strong>
                              <span>EMP-{record.employeeId}</span>
                            </div>
                          </div>
                        </td>

                        <td>{formatDate(record.attendanceDate)}</td>

                        <td>{formatTime(record.checkIn)}</td>

                        <td>{formatTime(record.checkOut)}</td>

                        <td>
                          <span
                            className={`attendance-status ${String(
                              record.status
                            ).toLowerCase().replace('-', '')}`}
                          >
                            {getStatusIcon(record.status)}
                            {record.status}
                          </span>
                        </td>

                        <td>
                          <span className="attendance-notes">
                            {record.notes || '—'}
                          </span>
                        </td>

                        <td>
                          <div className="attendance-row-actions">
                            <button
                              type="button"
                              title="Edit attendance"
                              onClick={() =>
                                navigate(`/attendance/edit/${record.id}`)
                              }
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              title="Delete attendance"
                              onClick={() => handleDelete(record.id)}
                            >
                              <Trash2 size={16} />
                            </button>

                            <button
                              type="button"
                              title="More actions"
                            >
                              <MoreHorizontal size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="attendance-table-footer">
              <span>
                Showing {filteredRecords.length} of {records.length} records
              </span>
              <span>Live attendance data</span>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}

export default Attendance;
