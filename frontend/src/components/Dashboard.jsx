import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getStats, getStudents } from "../api/studentApi";
import { FaUsers, FaBuilding, FaCalendarAlt, FaPlus } from "react-icons/fa";

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, deptStats: [], yearStats: [] });
  const [recentStudents, setRecentStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsRes, studentsRes] = await Promise.all([
        getStats(),
        getStudents(),
      ]);
      setStats(statsRes.data);
      setRecentStudents(studentsRes.data.slice(0, 5));
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  const getDeptCount = (dept) => {
    const found = stats.deptStats.find((d) => d._id === dept);
    return found ? found.count : 0;
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-light" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="page-header d-flex justify-content-between align-items-center">
        <div>
          <h2>📊 Dashboard</h2>
          <p>Overview of all student records</p>
        </div>
        <Link to="/add" className="btn btn-accent d-flex align-items-center gap-2">
          <FaPlus /> Add Student
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-4">
        <div className="col-md-3 col-6 animate-in">
          <div className="stat-card purple">
            <FaUsers className="stat-icon" />
            <div className="stat-label">Total Students</div>
            <div className="stat-number">{stats.total}</div>
          </div>
        </div>
        <div className="col-md-3 col-6 animate-in">
          <div className="stat-card blue">
            <FaBuilding className="stat-icon" />
            <div className="stat-label">Departments</div>
            <div className="stat-number">{stats.deptStats.length}</div>
          </div>
        </div>
        <div className="col-md-3 col-6 animate-in">
          <div className="stat-card green">
            <FaCalendarAlt className="stat-icon" />
            <div className="stat-label">Years Active</div>
            <div className="stat-number">{stats.yearStats.length}</div>
          </div>
        </div>
        <div className="col-md-3 col-6 animate-in">
          <div className="stat-card orange">
            <FaUsers className="stat-icon" />
            <div className="stat-label">Recent (Today)</div>
            <div className="stat-number">{recentStudents.length}</div>
          </div>
        </div>
      </div>

      {/* Department Breakdown */}
      <div className="row g-4 mb-4">
        <div className="col-lg-6">
          <div className="table-container p-3">
            <h6 className="mb-3" style={{ color: "var(--accent-light)" }}>Department-wise Count</h6>
            {stats.deptStats.length === 0 ? (
              <p className="text-secondary text-center py-3">No data yet</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-dark-custom">
                  <thead>
                    <tr>
                      <th>Department</th>
                      <th>Students</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.deptStats.map((d) => (
                      <tr key={d._id}>
                        <td><span className={`badge-dept badge-${d._id}`}>{d._id}</span></td>
                        <td>{d.count}</td>
                        <td>{stats.total ? ((d.count / stats.total) * 100).toFixed(1) : 0}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-6">
          <div className="table-container p-3">
            <h6 className="mb-3" style={{ color: "var(--accent-light)" }}>Year-wise Count</h6>
            {stats.yearStats.length === 0 ? (
              <p className="text-secondary text-center py-3">No data yet</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-dark-custom">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Students</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.yearStats.sort((a, b) => a._id - b._id).map((y) => (
                      <tr key={y._id}>
                        <td>Year {y._id}</td>
                        <td>{y.count}</td>
                        <td>{stats.total ? ((y.count / stats.total) * 100).toFixed(1) : 0}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Students */}
      <div className="table-container p-3">
        <h6 className="mb-3" style={{ color: "var(--accent-light)" }}>Recent Students</h6>
        {recentStudents.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📭</div>
            <p>No students added yet. Click "Add Student" to get started!</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-dark-custom">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Roll No.</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>CGPA</th>
                </tr>
              </thead>
              <tbody>
                {recentStudents.map((s) => (
                  <tr key={s._id}>
                    <td>{s.name}</td>
                    <td>{s.rollNumber}</td>
                    <td><span className={`badge-dept badge-${s.department}`}>{s.department}</span></td>
                    <td>Year {s.year}</td>
                    <td>
                      <span className={`cgpa-badge ${s.cgpa >= 8 ? "cgpa-high" : s.cgpa >= 5 ? "cgpa-mid" : "cgpa-low"}`}>
                        {s.cgpa}
                      </span>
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
