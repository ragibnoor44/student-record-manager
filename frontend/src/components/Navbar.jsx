import { NavLink } from "react-router-dom";
import { FaUserGraduate } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-custom sticky-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <FaUserGraduate size={24} />
          Student Record Manager
        </NavLink>
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Dashboard</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/students">All Students</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/add">Add Student</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
