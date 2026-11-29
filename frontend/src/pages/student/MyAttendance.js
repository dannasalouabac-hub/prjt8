import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
export default function MyAttendance() {
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
 api.get("/attendance")
      .then((res) => setRecords(res.data))
      .catch(() => setError("Impossible de charger vos absences"));
  }, []);
  // Taux = (Present + Late) / total x 100 : règle à valider avec l’établissement
  const stats = useMemo(() => {
    const total = records.length;
    const attended = records.filter((r) => r.status === "Present" || r.status === "Late").length;
    const absences = records.filter((r) => r.status === "Absent").length;
    return { total, absences, rate: total ? Math.round((attended / total) * 100) : 0 };
  }, [records]);
  return (
    <>
      <h1>Mon assiduité</h1>
      <p className="stat-label">Votre historique et l’état de vos justificatifs.</p>
      {error && <p className="alert-error">{error}</p>}
      <div className="grid-stats">
        <StatCard label="Taux d’assiduité" value={`${stats.rate} %`} />
        <StatCard label="Séances enregistrées" value={stats.total} />
        <StatCard label="Absences" value={stats.absences} />
      </div>
      <div className="card" style={{ overflowX: "auto" }}>
        {records.length === 0 && !error && <p>Aucune séance enregistrée pour le moment.</p>}
        {records.length > 0 && (
          <table>
            <thead>
              <tr><th>Date</th><th>Statut</th><th>Justificatif</th></tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record._id}>
                  <td>{record.session?.date
                    ? new Date(record.session.date).toLocaleDateString("fr-FR") : "—"}</td>
                  <td><StatusBadge value={record.status} /></td>
                  <td><StatusBadge value={record.justification?.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}