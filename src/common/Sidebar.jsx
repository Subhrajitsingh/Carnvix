import { NavLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Sidebarindex.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h4 className="logo">Carnvix Admin</h4>

      <ul className="nav flex-column mt-4">

        <li className="nav-item">
          <NavLink to="/" end className="nav-link-custom">
            Dashboard
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/bookings" className="nav-link-custom">
            Bookings
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/users" className="nav-link-custom">
            Users
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/photographers" className="nav-link-custom">
            Photographers
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/qualityControl" className="nav-link-custom">
            Quality Control
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/payments" className="nav-link-custom">
            Payments
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/cancellationAndDisputes" className="nav-link-custom">
            Cancellations & Disputes
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/reports" className="nav-link-custom">
            Reports
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/settings" className="nav-link-custom">
            Settings
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink to="/adminAndRoles" className="nav-link-custom">
            Admin & Roles
          </NavLink>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;