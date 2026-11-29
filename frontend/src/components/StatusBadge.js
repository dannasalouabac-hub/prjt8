const VARIANTS = {
  Present: "success", Approved: "success",
  Late: "warning", Pending: "warning",
  Absent: "danger", Rejected: "danger"
};
const LABELS = {
  Present: "Présent", Absent: "Absent", Late: "En retard",
  Pending: "En attente", Approved: "Validé", Rejected: "Refusé"
};
export default function StatusBadge({ value }) {
  if (!value) return <span className="badge badge-neutral">Aucun</span>;
  return (
    <span className={`badge badge-${VARIANTS[value] || "neutral"}`}>
      {LABELS[value] || value}
    </span>
  );
}