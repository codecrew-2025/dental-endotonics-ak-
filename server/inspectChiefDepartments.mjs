import mongoose from "mongoose";
const uri = "mongodb+srv://DentalUser:DentalUser%40123@cluster0.6iyogx8.mongodb.net/Dental?retryWrites=true&w=majority&appName=Cluster0";
const UserSchema = new mongoose.Schema({ name:String, email:String, phone:String, password:String, role:String, Identity:String, department:String, isGeneralDoctor:Boolean, isDeptDoctor:Boolean, specialization:String, staffId:String, createdBy:mongoose.Schema.Types.ObjectId, createdAt:Date }, { collection:"users" });
const User = mongoose.model("User", UserSchema);
(async () => {
  try {
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    const users = await User.find({ role: { $in: ["chief", "chief-doctor"] } }).lean();
    console.log("count", users.length);
    users.forEach(u => console.log(JSON.stringify({ _id: String(u._id), name: u.name, role: u.role, department: u.department, Identity: u.Identity }, null, 2)));
    await mongoose.disconnect();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
