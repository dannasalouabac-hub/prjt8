const Notification = require("../models/Notification");
async function createNotification(user, title, message, type) {
  return Notification.create({ user, title, message, type });
}
module.exports = createNotification;