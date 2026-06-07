import React from 'react';

const Section = ({ title, children }) => (
  <div style={{ marginBottom: 20 }}>
    <h3 style={{
      margin: '0 0 10px',
      fontSize: '1rem',
      fontWeight: 700,
      color: '#1d4ed8',
      borderBottom: '2px solid #bfdbfe',
      paddingBottom: 4,
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    }}>{title}</h3>
    {children}
  </div>
);

const Field = ({ label, value }) => {
  if (!value && value !== 0) return null;
  return (
    <div style={{ marginBottom: 6, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <span style={{ fontWeight: 600, color: '#374151', minWidth: 180, flexShrink: 0 }}>{label}:</span>
      <span style={{ color: '#111827', flex: 1, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{value}</span>
    </div>
  );
};

const toStr = (val) => {
  if (!val && val !== 0) return '';
  if (Array.isArray(val)) return val.filter(Boolean).join(', ');
  if (typeof val === 'object') return JSON.stringify(val);
  return String(val);
};

const ConservativeView = ({ caseData }) => {
  const d = caseData || {};
  const pics = Array.isArray(d.treatmentPictures) ? d.treatmentPictures : [];
  const quadrants = Array.isArray(d.quadrants) ? d.quadrants : [];
  const treatments = Array.isArray(d.treatments) ? d.treatments : [];
  const extra = d.extraOral || {};
  const intra = d.intraOral || {};
  const inv = d.investigationsDetail || {};

  return (
    <div style={{
      padding: '24px 28px',
      maxWidth: 900,
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif',
      color: '#111827',
      background: '#fff',
      borderRadius: 10,
      boxShadow: '0 2px 16px rgba(0,0,0,0.10)',
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 20, borderBottom: '2px solid #1d4ed8', paddingBottom: 12 }}>
        <img src="/images/logo.png" alt="SRM Logo" style={{ maxHeight: 60, marginBottom: 6 }} />
        <h2 style={{ margin: '4px 0 2px', fontSize: '1.3rem', color: '#1d4ed8' }}>SRM Dental College</h2>
        <h3 style={{ margin: 0, fontSize: '1rem', color: '#374151' }}>Conservative Dentistry &amp; Endodontics — Case Sheet</h3>
      </div>

      {/* Patient Info */}
      <Section title="Patient Information">
        <Field label="Patient Name" value={d.patientName || d.name} />
        <Field label="Patient ID" value={d.patientId || d.regNo} />
        <Field label="Case No." value={d.caseNo} />
        <Field label="Date" value={d.date} />
        <Field label="Age / Sex" value={d.ageSex} />
        <Field label="Address" value={d.address} />
        <Field label="Contact" value={d.contact} />
        <Field label="Doctor" value={d.doctorName} />
      </Section>

      {/* History */}
      <Section title="History">
        <Field label="Chief Complaint" value={toStr(d.chiefComplaint)} />
        <Field label="History of Present Illness" value={toStr(d.presentIllness)} />
        <Field label="Drug Allergies" value={toStr(d.drugAllergies)} />
        <Field label="Past Medical History" value={toStr(d.pastMedical)} />
        <Field label="Family History" value={toStr(d.familyHistory)} />
        <Field label="Past Dental History" value={toStr(d.pastDental)} />
        <Field label="Habits" value={toStr(d.habits)} />
        <Field label="Critical Medical Illness" value={toStr(d.criticalMedicalIllness)} />
      </Section>

      {/* Extra Oral Examination */}
      {(extra.tmj || extra.lymphNode || extra.swellingSinus) && (
        <Section title="Extra Oral Examination">
          <Field label="TMJ" value={extra.tmj} />
          <Field label="Lymph Node" value={extra.lymphNode} />
          <Field label="Swelling / Sinus" value={extra.swellingSinus} />
        </Section>
      )}

      {/* Intra Oral Examination */}
      {(intra.softTissue || intra.swellingSinus || intra.hardTissue || intra.hygieneStatus || intra.calculusNote) && (
        <Section title="Intra Oral Examination">
          <Field label="Soft Tissue" value={intra.softTissue} />
          <Field label="Swelling / Sinus" value={intra.swellingSinus} />
          <Field label="Hard Tissue" value={intra.hardTissue} />
          <Field label="Oral Hygiene Status" value={intra.hygieneStatus} />
          <Field label="Calculus Note" value={intra.calculusNote} />
        </Section>
      )}

      {/* Quadrants */}
      {quadrants.some(q => q.details) && (
        <Section title="Quadrant-wise Findings">
          {quadrants.map((q, i) => (
            q.details ? <Field key={i} label={q.name || `Quadrant ${i + 1}`} value={q.details} /> : null
          ))}
        </Section>
      )}

      {/* Investigations */}
      {(inv.pulpTesting?.thermalTest || inv.pulpTesting?.ept || inv.radiographic || d.investigations) && (
        <Section title="Investigations">
          {inv.pulpTesting?.thermalTest && <Field label="Thermal Test" value={inv.pulpTesting.thermalTest} />}
          {inv.pulpTesting?.ept && <Field label="EPT" value={inv.pulpTesting.ept} />}
          {inv.radiographic && <Field label="Radiographic" value={inv.radiographic} />}
          {d.investigations && <Field label="Other Investigations" value={d.investigations} />}
        </Section>
      )}

      {/* Periodontal */}
      {d.periodontalAssessment && (
        <Section title="Periodontal Assessment">
          <Field label="Assessment" value={d.periodontalAssessment} />
        </Section>
      )}

      {/* Diagnosis */}
      <Section title="Diagnosis &amp; Treatment Plan">
        <Field label="Provisional Diagnosis" value={toStr(d.provisionalDiagnosis)} />
        <Field label="Differential Diagnosis" value={toStr(d.differentialDiagnosis)} />
        <Field label="Final Diagnosis" value={toStr(d.finalDiagnosis)} />
        <Field label="Prognosis" value={toStr(d.prognosis)} />
        <Field label="Treatment Plan" value={toStr(d.treatmentPlan)} />
        <Field label="Referral" value={toStr(d.referral)} />
      </Section>

      {/* Treatment Records */}
      {treatments.length > 0 && (
        <Section title="Treatment Records">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ background: '#eff6ff' }}>
                <th style={{ padding: '6px 10px', border: '1px solid #bfdbfe', textAlign: 'left' }}>Date</th>
                <th style={{ padding: '6px 10px', border: '1px solid #bfdbfe', textAlign: 'left' }}>Treatment</th>
                <th style={{ padding: '6px 10px', border: '1px solid #bfdbfe', textAlign: 'left' }}>Receipt</th>
                <th style={{ padding: '6px 10px', border: '1px solid #bfdbfe', textAlign: 'left' }}>Staff</th>
              </tr>
            </thead>
            <tbody>
              {treatments.map((t, i) => (
                <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#f8faff' }}>
                  <td style={{ padding: '6px 10px', border: '1px solid #e5e7eb' }}>{t.date || '—'}</td>
                  <td style={{ padding: '6px 10px', border: '1px solid #e5e7eb' }}>{t.treatment || '—'}</td>
                  <td style={{ padding: '6px 10px', border: '1px solid #e5e7eb' }}>{t.receipt || '—'}</td>
                  <td style={{ padding: '6px 10px', border: '1px solid #e5e7eb' }}>{t.staff || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      )}

      {/* Approval Status */}
      {d.chiefApproval && (
        <Section title="Approval Status">
          <div style={{
            display: 'inline-block',
            padding: '4px 16px',
            borderRadius: 20,
            fontWeight: 700,
            fontSize: '0.9rem',
            background: d.chiefApproval?.toLowerCase().includes('approved') ? '#dcfce7' : '#fef9c3',
            color: d.chiefApproval?.toLowerCase().includes('approved') ? '#15803d' : '#92400e',
          }}>
            {d.chiefApproval}
          </div>
          {d.approvedBy && <Field label="Approved By" value={d.approvedBy} />}
          {d.approvedAt && <Field label="Approved At" value={new Date(d.approvedAt).toLocaleString()} />}
        </Section>
      )}

      {/* Treatment Pictures */}
      {pics.length > 0 && (
        <Section title="Treatment Pictures">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {pics.map((p, i) => (
              <div key={i} style={{ width: 130, height: 130, borderRadius: 8, overflow: 'hidden', border: '1px solid #e5e7eb', background: '#f9fafb' }}>
                <img
                  src={p.dataUrl || p}
                  alt={p.fileName || `Treatment ${i + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
};

export default ConservativeView;
