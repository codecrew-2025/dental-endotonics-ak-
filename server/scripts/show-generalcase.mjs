#!/usr/bin/env node
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.join(process.cwd(), 'server', '.env') });
import connectDB from '../config/db.js';
import GeneralCase from '../models/GeneralCase.js';

const patientId = process.argv[2];
if (!patientId) {
  console.error('Usage: node server/scripts/show-generalcase.mjs <patientId>');
  process.exit(2);
}

async function main() {
  await connectDB();
  const latest = await GeneralCase.findOne({ patientId: String(patientId).trim() }).sort({ createdAt: -1 }).lean();
  if (!latest) {
    console.log('No GeneralCase found for', patientId);
    process.exit(0);
  }
  console.log('GeneralCase for', patientId, JSON.stringify({ assignedPgId: latest.assignedPgId, assignedPgName: latest.assignedPgName, referredDepartment: latest.referredDepartment, selectedDepartments: latest.selectedDepartments, specialistStatus: latest.specialistStatus }, null, 2));
  process.exit(0);
}

main().catch((e) => { console.error(e); process.exit(2); });
