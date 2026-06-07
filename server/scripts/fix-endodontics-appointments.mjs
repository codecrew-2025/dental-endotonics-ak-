#!/usr/bin/env node
/*
 Script: fix-endodontics-appointments.mjs
 Purpose:
  - Find all GeneralCase records referred to Endodontics (common variants).
  - Optionally clear (delete) appointments for those patients (--clear flag).
  - Ensure existing appointments for those patients are updated to include
    `assigned_pg_ug_id` / `assignedPgUgId` when an `assignedPgId` exists on the case.

 Usage:
  node server/scripts/fix-endodontics-appointments.mjs [--clear]

 Note: This script connects to the same MongoDB used by the app. Run with caution.
*/

import dotenv from 'dotenv';
import path from 'path';
// Load server .env so the script can connect to the same DB as the app
dotenv.config({ path: path.join(process.cwd(), 'server', '.env') });

import connectDB from "../config/db.js";
import Appointment from "../models/AppoitmentBooked.js";
import GeneralCase from "../models/GeneralCase.js";

const args = process.argv.slice(2);
const doClear = args.includes("--clear");

const ENDODONTICS_KEYS = [
  'endodontics',
  'conservativedentistryandendodontics',
  'conservativedentistry',
  'conservative',
  'conservativeandendodontics',
  'conservativeendodontics',
  'conservativedentistryendodontics',
];

const normalize = (v) => String(v || '').trim().toLowerCase().replace(/[_\s]+/g, '');
const isEndo = (dept) => ENDODONTICS_KEYS.includes(normalize(dept));

const buildPatientQueryKeys = (ids) => {
  const uniq = Array.from(new Set(ids.map((id) => String(id || "").trim()).filter(Boolean)));
  const numeric = uniq
    .map((s) => {
      const n = Number(s);
      return String(n) === s ? n : null;
    })
    .filter((v) => v != null);
  return [...uniq, ...numeric];
};

async function main() {
  try {
    await connectDB();

    console.log('Fetching GeneralCase records referred to Endodontics...');

    const cases = await GeneralCase.find({}, { patientId: 1, assignedPgId: 1, referredDepartment: 1, selectedDepartments: 1 }).lean();

    const endoCases = cases.filter(c => {
      const dept = c.referredDepartment || (Array.isArray(c.selectedDepartments) ? c.selectedDepartments[0] : '');
      return isEndo(dept);
    });

    if (!endoCases.length) {
      console.log('No Endodontics cases found. Exiting.');
      process.exit(0);
    }

    const patientToPg = new Map();
    const patientIds = [];
    endoCases.forEach(c => {
      const pid = String(c.patientId || '').trim();
      if (!pid) return;
      patientIds.push(pid);
      const pg = c.assignedPgId ? String(c.assignedPgId).trim() : null;
      if (pg) patientToPg.set(pid, pg);
    });

    const patientQueryKeys = buildPatientQueryKeys(patientIds);

    console.log(`Found ${endoCases.length} endodontics cases for ${patientIds.length} patients.`);

    if (doClear) {
      console.log('Clearing appointments for these patients...');
      const delRes = await Appointment.deleteMany({ patientId: { $in: patientQueryKeys } });
      console.log(`Deleted ${delRes.deletedCount || 0} appointments.`);
    } else {
      console.log('No --clear flag provided; will not delete appointments.');
    }

    // Update appointments to include assigned PG/UG ids where present
    console.log('Updating appointments with assigned PG/UG ids where applicable...');
    let totalUpdated = 0;
    for (const [pid, pgId] of patientToPg.entries()) {
      const keys = buildPatientQueryKeys([pid]);
      const res = await Appointment.updateMany(
        { patientId: { $in: keys } },
        { $set: { assigned_pg_ug_id: pgId, assignedPgUgId: pgId } }
      );
      totalUpdated += res.modifiedCount || 0;
    }

    console.log(`Updated ${totalUpdated} appointment documents with PG/UG assignments.`);
    console.log('Done.');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(2);
  }
}

main();
