import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const HOME_BY_ROLE = {
  admin: "/admin/users",
  teacher: "/teacher/sessions",
  student: "/student/attendance",
  academic_manager: "/manager/justifications"
};
export default function Home() {
  const { user } = useAuth();
  return <Navigate to={HOME_BY_ROLE[user.role]} replace />;
}