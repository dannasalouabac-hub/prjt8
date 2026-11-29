const AuditLog = require("../models/AuditLog");
async function logAction(user, action, entity, entityId, details = {}) {
  try {
    await AuditLog.create({
      user: user?._id,
      action,
      entity,
      entityId: String(entityId),
      details
    });
  } catch (error) {
    console.error("Audit non enregistré :", error.message);
  }
}
module.exports = logAction;