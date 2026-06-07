#!/usr/bin/env node
import dotenv from 'dotenv';
import path from 'path';
import { randomInt } from 'crypto';
import connectDB from '../config/db.js';
import GeneralCase from '../models/GeneralCase.js';
import Appointment from '../models/AppoitmentBooked.js';

dotenv.config({ path: path.join(process.cwd(), 'server', '.env') });

// Simple helper to pick an allowed time
const TIMES = [
  '9:00 AM','9:30 AM','10:00 AM','10:30 AM','11:30 AM','12:00 PM','12:30 PM','2:00 PM'
];

const daysFromNow = (d) => {
  const dt = new Date();
  dt.setDate(dt.getDate() + d);
  const y = dt.getFullYear();
  const m = String(dt.getMonth()+1).padStart(2,'0');
  const day = String(dt.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}

const generateBookingId = () => {
  return 'SRMDNT' + Math.floor(100000 + Math.random()*900000).toString();
}

async function main() {
  await connectDB();
  const ENDODONTICS_KEYS = new Set(['endodontics','conservativedentistryandendodontics','conservativedentistry','conservative','conservativeandendodontics','conservativeendodontics','conservativedentistryendodontics']);

  const cases = await GeneralCase.find({}).lean();
  const endoCases = cases.filter(c => {
    const dept = String(c.referredDepartment || (Array.isArray(c.selectedDepartments)?c.selectedDepartments[0]:'')).trim().toLowerCase().replace(/[_\s]+/g,'');
    return ENDODONTICS_KEYS.has(dept) && String(c.assignedPgId || '').trim();
  });

  if (!endoCases.length) {
    console.log('No Endodontics GeneralCase records with assigned PG found.');
    process.exit(0);
  }

  let created = 0;
  for (const c of endoCases) {
    const pid = String(c.patientId || '').trim();
    if (!pid) continue;

    // Skip if an appointment exists in future for this patient
    const today = new Date().toISOString().split('T')[0];
    const existing = await Appointment.findOne({ patientId: pid, appointmentDate: { $gte: today } }).lean();
    if (existing) continue;

    const bookingId = generateBookingId();
    const appointmentDate = daysFromNow(randomInt(2, 20));
    const appointmentTime = TIMES[randomInt(0, TIMES.length)];

    await Appointment.create({
      bookingId,
      patientId: pid,
      patientEmail: c.patientEmail || 'unknown@example.com',
      chiefComplaint: c.chiefComplaint || 'Referral to Endodontics',
      appointmentDate,
      appointmentTime,
      doctorId: c.specialistDoctorId || null,
      status: 'assigned',
      assigned_pg_ug_id: String(c.assignedPgId).trim(),
      assignedPgUgId: String(c.assignedPgId).trim(),
      needsPgApproval: true
    });

    created += 1;
  }

  console.log('Seeded', created, 'appointments for Endodontics cases.');
  process.exit(0);
}

main().catch(e => { console.error(e); process.exit(2); });
