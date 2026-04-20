import { NavLink } from "react-router-dom";
import { BsBriefcase } from "react-icons/bs";
import { MdDashboard, MdAnalytics } from "react-icons/md";
import { FaListUl, FaPlus } from "react-icons/fa";

const Navbar = () => {
  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: <MdDashboard /> },
    { path: "/applications", label: "Applications", icon: <FaListUl /> },
    { path: "/applications/new", label: "Add Job", icon: <FaPlus /> },
    { path: "/analytics", label: "Analytics", icon: <MdAnalytics /> },
  ];

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2 text-blue-600 font-bold text-xl">
        <BsBriefcase className="text-2xl" />
        <span>JobTracker</span>
      </div>

      {/* Nav Links */}
      <ul className="flex items-center gap-6">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-lg transition-all duration-200
                ${isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-500 hover:text-blue-600 hover:bg-blue-50"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;