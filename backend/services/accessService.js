const Assignment = require("../models/Assignment");
const Session = require("../models/Session");
// Identifiants des affectations dont l’enseignant est responsable
async function assignmentIdsOf(teacherId) {
  const items = await Assignment.find({ teacher: teacherId }).select("_id");
  return items.map((a) => a._id);
}
// Identifiants des séances rattachées aux affectations de l’enseignant
async function sessionIdsOf(teacherId) {
  const assignmentIds = await assignmentIdsOf(teacherId);
  const sessions = await Session.find({ assignment: { $in: assignmentIds } }).select("_id");
  return sessions.map((s) => s._id);
}
module.exports = { assignmentIdsOf, sessionIdsOf };