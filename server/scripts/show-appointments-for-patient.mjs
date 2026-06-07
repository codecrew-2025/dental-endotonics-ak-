#!/usr/bin/env node
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.join(process.cwd(), 'server', '.env') });
import connectDB from '../config/db.js';
import Appointment from '../models/AppoitmentBooked.js';

const patientId = process.argv[2];
if (!patientId) {
  console.error('Usage: node server/scripts/show-appointments-for-patient.mjs <patientId>');
  process.exit(2);
}

async function main() {
  await connectDB();
  const appts = await Appointment.find({ patientId: String(patientId).trim() }).sort({ appointmentDate: 1, appointmentTime: 1 }).lean();
  if (!appts || !appts.length) {
    console.log('No appointments for', patientId);
    process.exit(0);
  }
  appts.forEach(a => {
    console.log(JSON.stringify({ bookingId: a.bookingId, patientId: a.patientId, doctorId: a.doctorId, assigned_pg_ug_id: a.assigned_pg_ug_id, assignedPgUgId: a.assignedPgUgId, pgDoctorId: a.pgDoctorId, status: a.status, needsPgApproval: a.needsPgApproval, createdAt: a.createdAt }, null, 2));
  });
  process.exit(0);
}

main().catch(e => { console.error(e); process.exit(2); });
