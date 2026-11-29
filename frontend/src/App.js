import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppLayout from "./layouts/AppLayout";
import Login from "./pages/auth/Login";
import Home from "./pages/Home";
import UsersPage from "./pages/admin/UsersPage";
import SessionsPage from "./pages/teacher/SessionsPage";
import MyAttendance from "./pages/student/MyAttendance";
import JustificationsPage from "./pages/academic-manager/JustificationsPage";
function Unauthorized() {
  return <h2 className="card">Accès non autorisé</h2>;
}
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="/" element={<Home />} />
            <Route path="/admin/users" element={
              <ProtectedRoute roles={["admin"]}><UsersPage /></ProtectedRoute>} />
            <Route path="/teacher/sessions" element={
              <ProtectedRoute roles={["teacher"]}><SessionsPage /></ProtectedRoute>} />
            <Route path="/student/attendance" element={
              <ProtectedRoute roles={["student"]}><MyAttendance /></ProtectedRoute>} />
            <Route path="/manager/justifications" element={
              <ProtectedRoute roles={["academic_manager"]}><JustificationsPage /></ProtectedRoute>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}