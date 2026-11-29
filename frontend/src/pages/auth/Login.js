import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
     const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Connexion impossible");
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="login-page">
      <section className="card login-card">
        <h1>School Attendance</h1>
        <p className="stat-label">Connectez-vous à votre espace.</p>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Adresse e-mail</label>
            <input id="email" name="email" type="email" autoComplete="username"
              value={form.email} onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="password">Mot de passe</label>
            <input id="password" name="password" type="password" autoComplete="current-password"
              value={form.password} onChange={handleChange} required />
          </div>
          {error && <p className="alert-error" role="alert">{error}</p>}
          <button className="btn btn-primary" type="submit" disabled={loading}
            style={{ width: "100%" }}>
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </section>
    </main>
  );
}