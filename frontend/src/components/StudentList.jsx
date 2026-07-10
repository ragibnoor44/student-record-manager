import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getStudents, deleteStudent } from "../api/studentApi";
import { FaSearch, FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";
import { Modal, Button } from "react-bootstrap";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    loadStudents();
  }, [search, department, year]);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const params = {};
      if (search) params.search = search;
      if (department) params.department = department;
      if (year) params.year = year;
      const res = await getStudents(params);
      setStudents(res.data);
    } catch (err) {
      toast.error("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowModal(true);
  };

  const handleDelete = async () => {
    try {
      await deleteStudent(deleteId);
      toast.success("Student deleted successfully!");
      setShowModal(false);
      loadStudents();
    } catch (err) {
      toast.error("Failed to delete student");
    }
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="page-header d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div>
          <h2>📋 All Students</h2>
          <p>Manage student records</p>
        </div>
        <Link to="/add" className="btn btn-accent d-flex align-items-center gap-2">
          <FaPlus /> Add Student
        </Link>
      </div>

      {/* Search & Filters */}
      <div className="search-container mb-4">
        <div className="row g-3">
          <div className="col-md-5">
            <div className="input-group">
              <span className="input-group-text" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}>
                <FaSearch />
              </span>
              <input
                type="text"
                className="form-control form-control-dark"
                placeholder="Search by name, roll number, email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-3">
            <select className="form-select form-select-dark" value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">All Departments</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="ME">ME</option>
              <option value="CE">CE</option>
              <option value="EE">EE</option>
              <option value="IT">IT</option>
            </select>
          </div>
          <div className="col-md-2">
            <select className="form-select form-select-dark" value={year} onChange={(e) => setYear(e.target.value)}>
              <option value="">All Years</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>
          </div>
          <div className="col-md-2">
            <button className="btn btn-glass w-100" onClick={() => { setSearch(""); setDepartment(""); setYear(""); }}>
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-light" role="status"></div>
        </div>
      ) : students.length === 0 ? (
        <div className="table-container">
          <div className="empty-state">
            <div className="icon">🔍</div>
            <h5>No Students Found</h5>
            <p>Try adjusting your search or filters, or add a new student.</p>
            <Link to="/add" className="btn btn-accent mt-2">Add Student</Link>
          </div>
        </div>
      ) : (
        <div className="table-container">
          <div className="table-responsive">
            <table className="table table-dark-custom">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Roll No.</th>
                  <th>Email</th>
                  <th>Dept</th>
                  <th>Year</th>
                  <th>CGPA</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, idx) => (
                  <tr key={s._id}>
                    <td>{idx + 1}</td>
                    <td className="fw-semibold">{s.name}</td>
                    <td>{s.rollNumber}</td>
                    <td style={{ color: "var(--text-secondary)" }}>{s.email}</td>
                    <td><span className={`badge-dept badge-${s.department}`}>{s.department}</span></td>
                    <td>Year {s.year}</td>
                    <td>
                      <span className={`cgpa-badge ${s.cgpa >= 8 ? "cgpa-high" : s.cgpa >= 5 ? "cgpa-mid" : "cgpa-low"}`}>
                        {s.cgpa}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex gap-1">
                        <Link to={`/edit/${s._id}`} className="action-btn edit" title="Edit">
                          <FaEdit />
                        </Link>
                        <button className="action-btn delete" title="Delete" onClick={() => confirmDelete(s._id)}>
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 text-end" style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
            Showing {students.length} student(s)
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered className="modal-dark">
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete this student record? This action cannot be undone.</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleDelete}>Delete</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
