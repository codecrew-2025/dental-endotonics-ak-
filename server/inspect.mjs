import mongoose from 'mongoose';

const mongoUri = 'mongodb://localhost:27017/dental-clinic';
const atlasUri = 'mongodb+srv://DentalUser:DentalUser%40123@cluster0.6iyogx8.mongodb.net/Dental?retryWrites=true&w=majority&appName=Cluster0';

async function inspect() {
  await mongoose.connect(atlasUri);
  console.log('Connected to DB');

  const Appointment = mongoose.model('Appointment', new mongoose.Schema({}, { strict: false }));
  const GeneralCase = mongoose.model('GeneralCase', new mongoose.Schema({}, { strict: false }));
  const User = mongoose.model('User', new mongoose.Schema({}, { strict: false }));

  const appt = await Appointment.findOne({ bookingId: 'SRMDNT745734' });
  console.log('--- Appointment SRMDNT745734 ---');
  console.log(JSON.stringify(appt, null, 2));

  if (appt) {
    const cases = await GeneralCase.find({ patientId: appt.patientId });
    console.log(`--- GeneralCase for Patient ${appt.patientId} ---`);
    console.log(JSON.stringify(cases, null, 2));
  }

  const pg = await User.findOne({ Identity: 'PGGND01' });
  console.log('--- PG PGGND01 ---');
  console.log(JSON.stringify(pg, null, 2));

  await mongoose.disconnect();
}

inspect().catch(console.error);
