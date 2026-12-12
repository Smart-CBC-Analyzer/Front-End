// Demo patient records
export const initialAnalyses = [
  {
    id: "CBC-1004",
    patientName: "Maya Hassan",
    recordNumber: "MR-2041",
    age: 28,
    sex: "Female",
    date: "2026-12-10",
    hgb: 10.4,
    rbc: 4.1,
    hct: 33,
    mcv: 76,
    mch: 24,
    mchc: 31,
    rdw: 15.8,
    wbc: 6.2,
    plt: 280,
    status: "Needs review",
    classification: "Not analyzed by a connected model",
    confidence: null
  },
  {
    id: "CBC-1003",
    patientName: "Omar Ali",
    recordNumber: "MR-2038",
    age: 35,
    sex: "Male",
    date: "2026-12-09",
    hgb: 14.1,
    rbc: 4.8,
    hct: 43,
    mcv: 89,
    mch: 29,
    mchc: 33,
    rdw: 13.1,
    wbc: 7.0,
    plt: 245,
    status: "Demo only",
    classification: "Not analyzed by a connected model",
    confidence: null
  }
];

// Illustrative chart values, not real clinical results
export const chartData = [
  { day: "Mon", iron: 8, b12: 3, normal: 12 },
  { day: "Tue", iron: 10, b12: 4, normal: 14 },
  { day: "Wed", iron: 6, b12: 5, normal: 16 },
  { day: "Thu", iron: 12, b12: 2, normal: 13 },
  { day: "Fri", iron: 9, b12: 4, normal: 18 },
  { day: "Sat", iron: 5, b12: 2, normal: 10 },
  { day: "Sun", iron: 7, b12: 3, normal: 15 }
];
