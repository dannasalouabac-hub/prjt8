const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: {
    type: String,
    enum: ["admin", "teacher", "student", "academic_manager"],
    required: true
  },
  phone: String,
  isActive: { type: Boolean, default: true },
  studentProfile: { studentNumber: String, groupId: String, enrollmentYear: String },
  teacherProfile: { employeeNumber: String, specialty: String, department: String, hireDate: Date }
}, { timestamps: true });
// Le mot de passe ne sort jamais dans une réponse JSON
userSchema.set("toJSON", {
  transform: (doc, ret) => {
    delete ret.password;
    return ret;
  }
});
module.exports = mongoose.model("User", userSchema);