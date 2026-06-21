// Department-specific consent content mapping
// Each entry can include: title, tamil, english (optional)
const DEPARTMENT_CONTENTS = {
  Prosthodontics: {
    title: 'Prosthodontics',
    tamil: `செயற்கை பல் கட்டும் மருத்துவத்துறையின் சிகிச்சைப் பற்றி அனைத்து விவரங்களையும் அதற்கான சிகிச்சைக் காலம், எத்தனை முறை சிகிச்சைக்கு வரவேண்டும், அதற்குரிய கட்டணம், தேவையான இதர பல் சிகிச்சைகள் மற்றும் முன்காப்பு/பின் விளைவுகள் பற்றி விவரமாக என்னிடம் தெரிவிக்கப்பட்டது. சிகிச்சை காலத்தில் ஏற்படக்கூடிய மாற்றங்கள் மற்றும் அபாயங்கள் தெளிவாக விளக்கப்பட்டன. நான் பரிந்துரைக்கப்படும் சிகிச்சையை புரிந்தெடுத்தேன் மற்றும் அதற்கு சம்மதத்தினை அளிக்கிறேன்.`,
    english: `I have been informed in detail about the prosthodontic treatment plan, duration, expected number of visits, costs, and possible risks or complications. I understand the proposed treatment and give my consent to proceed.`
  },
  Periodontics: {
    title: 'Periodontics',
    tamil: `பல் நோய் மற்றும் அவற்றின் சிகிச்சைகள் (பீரியடாண்டிக் சிகிச்சைகள்) பற்றிய தகவல்கள், சிகிச்சை நடைமுறை, சிகிச்சைக் காலம், தேவையான பின்பற்றல்கள் மற்றும் சாத்தியமான சைகாலைகள் பற்றிய விளக்கம் என்னிடம் வழங்கப்பட்டது. நான் பற்களின் அழற்சி மற்றும் ஜிஂக் சிகிச்சை குறித்த பரிந்துரைகளை புரிந்து, அதற்கு சம்மதிக்கிறேன்.`,
    english: `I have been explained about periodontal (gum) disease treatments including procedures, expected timeline, follow-up care, and potential complications. I understand and consent to the recommended periodontal treatment.`
  },
  Orthodontics: {
    title: 'Orthodontics',
    tamil: `முறுக்குப் பற்கள்/வழுக்குகளை சரி செய்யும் அறுவைச் சிகிச்சைகள் பற்றிய முழு விளக்கம் அளிக்கப்பட்டது. சிகிச்சை காலம், எச்சரிக்கை, போர்வைகள்/பயன்பாடுகள், கட்டணம் மற்றும் சாத்தியமான பின்விளைவுகள் குறித்து விரிவாக விளக்கப்பட்டது. நான் சிகிச்சையின் தேவையும் முடிவுகளையும் புரிந்து சம்மதிக்கிறேன்.`,
    english: `I have been informed about orthodontic treatment options, treatment duration, appliances to be used, associated costs, and potential side effects. I understand the treatment plan and consent to proceed.`
  }
  ,
  'Oral Medicine and Radiology': {
    title: 'Oral Medicine and Radiology',
    tamil: `வாயு மருத்துவம் மற்றும் ஞானக்கதிரியல் தொடர்பான சிகிச்சைகள், அவற்றின் நோக்கு, செயல்முறை, சாத்திய அத்தியாயங்கள் மற்றும் ஆர்டிகல்/இன்வெஸ்டிகேஷன் (எக்ஸ்ரே, CBCT) பற்றிய விளக்கம் எனக்கு வழங்கப்பட்டது. சிகிச்சைக்கான தேவைகள், எதிர்பார்க்கப்படும் பயன்கள் மற்றும் அபாயங்கள் தெளிவாக விளக்கப்பட்டன. நான் இந்த சிகிச்சையை புரிந்து, அதற்கு சம்மதிக்கிறேன்.`,
    english: `I have been informed about the diagnosis and medical management relevant to Oral Medicine and Radiology, including any imaging (X-rays, CBCT), the proposed plan, expected benefits, and potential risks or complications. I understand the information provided and give my consent to proceed.`
  },
  'Conservative Dentistry and Endodontics': {
    title: 'Conservative Dentistry and Endodontics',
    tamil: `பல் பாதுகாப்பு மற்றும் எண்டோடோன்டிக்ஸ் சிகிச்சைகள் (ரூட் கனால் சிகிச்சை, பல் நிரப்புதல், பற்களின் மீட்பு) பற்றிய முழு விவரங்களும், சிகிச்சை நடைமுறை, சிகிச்சைக் காலம், எதிர்பார்க்கப்படும் முடிவுகள், கட்டணம் மற்றும் சாத்தியமான அபாயங்கள் பற்றிய விளக்கம் எனக்கு வழங்கப்பட்டது. சிகிச்சையின் போது வலி நிவாரணம், மயக்க மருந்து பயன்பாடு மற்றும் பின் விளைவுகள் குறித்தும் விரிவாக விளக்கப்பட்டன. நான் பரிந்துரைக்கப்படும் சிகிச்சையை புரிந்தெடுத்தேன் மற்றும் அதற்கு சம்மதத்தினை அளிக்கிறேன்.`,
    english: `I have been informed in detail about the Conservative Dentistry and Endodontics treatment plan including root canal treatment, dental restorations, and tooth preservation procedures. The treatment procedures, expected duration, number of visits, costs, use of anaesthesia, and possible risks or complications have been clearly explained to me. I understand the proposed treatment and give my consent to proceed.`
  }
};

export function getDepartmentContent(department) {
  if (!department) return null;
  const raw = String(department).trim();

  // Try exact match first
  if (DEPARTMENT_CONTENTS[raw]) return DEPARTMENT_CONTENTS[raw];

  // Normalize input (lowercase, remove spaces, underscores, hyphens)
  const norm = raw.toLowerCase().replace(/^[\/]*/, '').replace(/[\s_\-]+/g, '');

  // Map common normalized keys/pathnames to the canonical department key
  const NORMALIZED_TO_CANONICAL = {
    oral: 'Oral Medicine and Radiology',
    oralmedicine: 'Oral Medicine and Radiology',
    oralmedicineandradiology: 'Oral Medicine and Radiology',
    oralmedicineradiology: 'Oral Medicine and Radiology',
    oralm: 'Oral Medicine and Radiology',
    'oral-medicine': 'Oral Medicine and Radiology',
    'oral-medicine-and-radiology': 'Oral Medicine and Radiology',
    pedodontics: 'Pedodontics',
    prosthodontics: 'Prosthodontics',
    periodontics: 'Periodontics',
    orthodontics: 'Orthodontics',
    conservative: 'Conservative Dentistry and Endodontics',
    conservativedentistry: 'Conservative Dentistry and Endodontics',
    endodontics: 'Conservative Dentistry and Endodontics',
    general: 'General Dentistry',
    generaldentistry: 'General Dentistry'
  };

  const canonical = NORMALIZED_TO_CANONICAL[norm];
  if (canonical && DEPARTMENT_CONTENTS[canonical]) return DEPARTMENT_CONTENTS[canonical];

  return null;
}

export default DEPARTMENT_CONTENTS;
