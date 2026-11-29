import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const MENUS = {
  admin: [
    { to: "/admin/users", label: "Utilisateurs" },
    { to: "/admin/audit", label: "Journal d’audit" }
  ],
  teacher: [{ to: "/teacher/sessions", label: "Mes séances" }],
  student: [{ to: "/student/attendance", label: "Mon assiduité" }],
  academic_manager: [{ to: "/manager/justifications", label: "Justificatifs" }]
};
export default function AppLayout() {
  const { user, logout } = useAuth();
  const items = MENUS[user.role] || [];
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">School<span>Attendance</span></div>
        <nav>
          {items.map((item) => (
            <NavLink key={item.to} to={item.to} className="nav-link">
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <p>{user.firstName} {user.lastName}</p>
          <button className="btn btn-ghost" onClick={logout}>Déconnexion</button>
        </div>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}