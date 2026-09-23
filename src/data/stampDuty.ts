interface StampDutyRate {
  state: string;
  stampDutyMale: number;
  stampDutyFemale: number;
  stampDutyJoint: number;
  registrationFee: number;
  registrationFeeCap: number | null;
  municipalCorpRate?: number;
  municipalCouncilRate?: number;
  gramPanchayatRate?: number;
  notes?: string;
  source: string;
  lastVerified: string;
}

export const stampDutyRates: StampDutyRate[] = [
  {
    state: "Maharashtra",
    stampDutyMale: 6,
    stampDutyFemale: 5,
    stampDutyJoint: 5.5,
    registrationFee: 1,
    registrationFeeCap: 30000,
    municipalCorpRate: 6,
    municipalCouncilRate: 4,
    gramPanchayatRate: 3,
    notes: "Rates vary by municipal area: Corp (6%), Council (4%), Gram Panchayat (3%).",
    source: "igrmaharashtra.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Karnataka",
    stampDutyMale: 5,
    stampDutyFemale: 5,
    stampDutyJoint: 5,
    registrationFee: 2,
    registrationFeeCap: null,
    notes: "Stamp duty is tier-based: 2% (upto ₹20L), 3% (₹20-45L), 5% (above ₹45L). Registration fee increased to 2% in Aug 2025.",
    source: "igr.karnataka.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Delhi",
    stampDutyMale: 6,
    stampDutyFemale: 4,
    stampDutyJoint: 5,
    registrationFee: 1,
    registrationFeeCap: null,
    source: "revenue.delhi.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Tamil Nadu",
    stampDutyMale: 7,
    stampDutyFemale: 7,
    stampDutyJoint: 7,
    registrationFee: 4,
    registrationFeeCap: null,
    notes: "No gender concession for general sale deeds.",
    source: "tnreginet.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Telangana",
    stampDutyMale: 5.5, // 4% base + 1.5% transfer duty in urban areas
    stampDutyFemale: 5.5,
    stampDutyJoint: 5.5,
    registrationFee: 0.5,
    registrationFeeCap: null,
    notes: "Base is 4% but 1.5% transfer duty applied in urban/municipal areas.",
    source: "registration.telangana.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Uttar Pradesh",
    stampDutyMale: 7,
    stampDutyFemale: 6,
    stampDutyJoint: 6.5,
    registrationFee: 1,
    registrationFeeCap: null,
    notes: "Transfers to blood-relatives incur a flat ₹5,000 duty.",
    source: "igrsup.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Gujarat",
    stampDutyMale: 4.9,
    stampDutyFemale: 3.9,
    stampDutyJoint: 4.4,
    registrationFee: 1,
    registrationFeeCap: 100000,
    source: "garvi.gujarat.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Rajasthan",
    stampDutyMale: 5,
    stampDutyFemale: 4,
    stampDutyJoint: 4.5,
    registrationFee: 1,
    registrationFeeCap: null,
    source: "epanjiyan.rajasthan.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "West Bengal",
    stampDutyMale: 6,
    stampDutyFemale: 6,
    stampDutyJoint: 6,
    registrationFee: 1,
    registrationFeeCap: null,
    notes: "Additional 1% duty in municipality areas.",
    source: "wbregistration.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Kerala",
    stampDutyMale: 8,
    stampDutyFemale: 8,
    stampDutyJoint: 8,
    registrationFee: 2,
    registrationFeeCap: null,
    source: "keralaregistration.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Haryana",
    stampDutyMale: 5, // Urban
    stampDutyFemale: 3, // Urban
    stampDutyJoint: 4,
    registrationFee: 3, // Can vary based on value, 1-3% max
    registrationFeeCap: 50000, 
    notes: "Rates shown are for urban areas. Rural rates are typically 2% lower.",
    source: "jamabandi.nic.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Punjab",
    stampDutyMale: 7,
    stampDutyFemale: 5,
    stampDutyJoint: 6,
    registrationFee: 1,
    registrationFeeCap: null,
    source: "igpunjab.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Madhya Pradesh",
    stampDutyMale: 7.5, // Total duty incl Janpad cess
    stampDutyFemale: 7.5,
    stampDutyJoint: 7.5,
    registrationFee: 3,
    registrationFeeCap: null,
    notes: "Stamp duty is high, generally 7.5% depending on urban/rural classification.",
    source: "mpigr.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Andhra Pradesh",
    stampDutyMale: 5,
    stampDutyFemale: 5,
    stampDutyJoint: 5,
    registrationFee: 1,
    registrationFeeCap: 20000,
    source: "registration.ap.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Bihar",
    stampDutyMale: 6, // Urban
    stampDutyFemale: 5.7, // Urban
    stampDutyJoint: 5.8,
    registrationFee: 2,
    registrationFeeCap: null,
    source: "bhumijankari.bihar.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Odisha",
    stampDutyMale: 5,
    stampDutyFemale: 4,
    stampDutyJoint: 4.5,
    registrationFee: 2,
    registrationFeeCap: null,
    source: "igrodisha.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Assam",
    stampDutyMale: 8.25, // Total duty and cess
    stampDutyFemale: 8.25,
    stampDutyJoint: 8.25,
    registrationFee: 2, // 2% up to ₹5L, flat rate above
    registrationFeeCap: null,
    source: "igr.assam.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Uttarakhand",
    stampDutyMale: 5,
    stampDutyFemale: 3.75, // Concession up to 2.5L value, then normal
    stampDutyJoint: 4.37,
    registrationFee: 2,
    registrationFeeCap: 25000,
    source: "registration.uk.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Jharkhand",
    stampDutyMale: 4,
    stampDutyFemale: 4,
    stampDutyJoint: 4,
    registrationFee: 3, // Total Reg and court fee
    registrationFeeCap: null,
    source: "igrjharkhand.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Chhattisgarh",
    stampDutyMale: 5,
    stampDutyFemale: 4,
    stampDutyJoint: 4.5,
    registrationFee: 4,
    registrationFeeCap: null,
    source: "cg.nic.in/igrcg",
    lastVerified: "2026-03-01",
  },
  {
    state: "Goa",
    stampDutyMale: 3.5, // Varies significantly by threshold (up to 5% above ₹1Cr)
    stampDutyFemale: 3.5,
    stampDutyJoint: 3.5,
    registrationFee: 2.5, // Graduated
    registrationFeeCap: null,
    source: "goa.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Himachal Pradesh",
    stampDutyMale: 6,
    stampDutyFemale: 4,
    stampDutyJoint: 5,
    registrationFee: 2,
    registrationFeeCap: null,
    source: "admis.hp.nic.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Jammu and Kashmir",
    stampDutyMale: 5, // Urban
    stampDutyFemale: 0, // 0-3% based on area size
    stampDutyJoint: 2.5,
    registrationFee: 1.2,
    registrationFeeCap: null,
    source: "igr.jk.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Tripura",
    stampDutyMale: 5,
    stampDutyFemale: 4,
    stampDutyJoint: 4.5,
    registrationFee: 1.5, // Sliding scale
    registrationFeeCap: null,
    source: "revenue.tripura.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Meghalaya",
    stampDutyMale: 9, // Highest composite rate
    stampDutyFemale: 7, 
    stampDutyJoint: 8,
    registrationFee: 1, 
    registrationFeeCap: null,
    source: "megigr.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Manipur",
    stampDutyMale: 7,
    stampDutyFemale: 5,
    stampDutyJoint: 6,
    registrationFee: 1,
    registrationFeeCap: null,
    source: "manipur.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Nagaland",
    stampDutyMale: 5,
    stampDutyFemale: 5,
    stampDutyJoint: 5,
    registrationFee: 2,
    registrationFeeCap: null,
    source: "nagaland.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Arunachal Pradesh",
    stampDutyMale: 6,
    stampDutyFemale: 6,
    stampDutyJoint: 6,
    registrationFee: 1,
    registrationFeeCap: null,
    source: "arunachalpradesh.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Mizoram",
    stampDutyMale: 9,
    stampDutyFemale: 9,
    stampDutyJoint: 9,
    registrationFee: 1,
    registrationFeeCap: null,
    source: "mizoram.gov.in",
    lastVerified: "2026-03-01",
  },
  {
    state: "Sikkim",
    stampDutyMale: 5,
    stampDutyFemale: 5,
    stampDutyJoint: 5,
    registrationFee: 1,
    registrationFeeCap: null,
    source: "sikkim.gov.in",
    lastVerified: "2026-03-01",
  }
];

