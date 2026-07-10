import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createStudent, getStudent, updateStudent } from "../api/studentApi";
import { toast } from "react-toastify";

const initialForm = {
  name: "",
  rollNumber: "",
  email: "",
  phone: "",
  department: "",
  year: "",
  cgpa: "",
  address: "",
};

export default function StudentForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      loadStudent();
    }
  }, [id]);

  const loadStudent = async () => {
    try {
      const res = await getStudent(id);
      setForm({
        name: res.data.name || "",
        rollNumber: res.data.rollNumber || "",
        email: res.data.email || "",
        phone: res.data.phone || "",
        department: res.data.department || "",
        year: res.data.year?.toString() || "",
        cgpa: res.data.cgpa?.toString() || "",
        address: res.data.address || "",
      });
    } catch (err) {
      toast.error("Failed to load student data");
      navigate("/students");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = {
      ...form,
      year: Number(form.year),
      cgpa: form.cgpa ? Number(form.cgpa) : 0,
    };

    try {
      if (isEdit) {
        await updateStudent(id, data);
        toast.success("Student updated successfully!");
      } else {
        await createStudent(data);
        toast.success("Student added successfully!");
      }
      navigate("/students");
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="page-header">
        <h2>{isEdit ? "✏️ Edit Student" : "➕ Add New Student"}</h2>
        <p>{isEdit ? "Update student information" : "Fill in the details to add a new student"}</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="form-container animate-in">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                {/* Name */}
                <div className="col-md-6">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control form-control-dark"
                    placeholder="Enter full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Roll Number */}
                <div className="col-md-6">
                  <label className="form-label">Roll Number *</label>
                  <input
                    type="text"
                    name="rollNumber"
                    className="form-control form-control-dark"
                    placeholder="e.g. 2024CSE001"
                    value={form.rollNumber}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="col-md-6">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control form-control-dark"
                    placeholder="student@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Phone */}
                <div className="col-md-6">
                  <label className="form-label">Phone</label>
                  <input
                    type="text"
                    name="phone"
                    className="form-control form-control-dark"
                    placeholder="Enter phone number"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                {/* Department */}
                <div className="col-md-4">
                  <label className="form-label">Department *</label>
                  <select
                    name="department"
                    className="form-select form-select-dark"
                    value={form.department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Dept</option>
                    <option value="CSE">CSE</option>
                    <option value="ECE">ECE</option>
                    <option value="ME">ME</option>
                    <option value="CE">CE</option>
                    <option value="EE">EE</option>
                    <option value="IT">IT</option>
                  </select>
                </div>

                {/* Year */}
                <div className="col-md-4">
                  <label className="form-label">Year *</label>
                  <select
                    name="year"
                    className="form-select form-select-dark"
                    value={form.year}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Year</option>
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                  </select>
                </div>

                {/* CGPA */}
                <div className="col-md-4">
                  <label className="form-label">CGPA</label>
                  <input
                    type="number"
                    name="cgpa"
                    className="form-control form-control-dark"
                    placeholder="0 - 10"
                    value={form.cgpa}
                    onChange={handleChange}
                    min="0"
                    max="10"
                    step="0.01"
                  />
                </div>

                {/* Address */}
                <div className="col-12">
                  <label className="form-label">Address</label>
                  <textarea
                    name="address"
                    className="form-control form-control-dark"
                    placeholder="Enter address"
                    value={form.address}
                    onChange={handleChange}
                    rows="3"
                  />
                </div>

                {/* Buttons */}
                <div className="col-12 d-flex gap-3 mt-4">
                  <button type="submit" className="btn btn-accent px-4" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        {isEdit ? "Updating..." : "Adding..."}
                      </>
                    ) : (
                      isEdit ? "Update Student" : "Add Student"
                    )}
                  </button>
                  <button type="button" className="btn btn-glass" onClick={() => navigate("/students")}>
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
