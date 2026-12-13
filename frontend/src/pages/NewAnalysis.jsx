import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

import {
  Save,
  Info,
  ChevronDown,
  User,
  ClipboardList,
  CheckCircle2,
  Sparkles,
  RotateCcw
} from "lucide-react";

import CBCInput from "../components/CBCInput";
import { getAnalyses, saveAnalyses } from "../utils/storage";

// Initial form values
const emptyForm = {
  patientName: "",
  recordNumber: "",
  age: "",
  sex: "",
  clinicalNotes: "",

  hgb: "",
  rbc: "",
  hct: "",
  mcv: "",
  mch: "",
  mchc: "",
  rdw: "",
  wbc: "",
  plt: "",

  mpv: "",
  pct: "",
  neutrophils: "",
  lymphocytes: "",
  monocytes: "",
  eosinophils: "",
  basophils: "",

  historyAnemia: "",
  familyHistory: "",
  substanceUse: ""
};

// Core CBC fields
const coreFields = [
  ["hgb", "Hemoglobin (HGB)", "g/dL"],
  ["rbc", "Red Blood Cells (RBC)", "10⁶/µL"],
  ["hct", "Hematocrit (HCT)", "%"],
  ["mcv", "Mean Corpuscular Volume (MCV)", "fL"],
  ["mch", "Mean Corpuscular Hemoglobin (MCH)", "pg"],
  ["mchc", "Mean Corpuscular Hemoglobin Concentration (MCHC)", "g/dL"],
  ["rdw", "Red Cell Distribution Width (RDW-CV)", "%"],
  ["wbc", "White Blood Cells (WBC)", "10³/µL"],
  ["plt", "Platelets (PLT)", "10³/µL"]
];

// Additional CBC fields
const additionalFields = [
  ["mpv", "Mean Platelet Volume (MPV)", "fL"],
  ["pct", "Plateletcrit (PCT)", "%"],
  ["neutrophils", "Neutrophils", "%"],
  ["lymphocytes", "Lymphocytes", "%"],
  ["monocytes", "Monocytes", "%"],
  ["eosinophils", "Eosinophils", "%"],
  ["basophils", "Basophils", "%"]
];

const allCBCFields = [...coreFields, ...additionalFields];

const historyFields = [
  ["historyAnemia", "History of Anemia"],
  ["familyHistory", "Family History of Anemia"],
  ["substanceUse", "Substance Use"]
];

// Demo values for UI testing only
const sampleData = {
  patientName: "Sample Patient",
  recordNumber: "DEMO-001",
  age: "28",
  sex: "Female",
  clinicalNotes: "Demo data - not a real patient",

  hgb: "10.4",
  rbc: "4.1",
  hct: "33",
  mcv: "76",
  mch: "24",
  mchc: "31",
  rdw: "15.8",
  wbc: "6.2",
  plt: "280",

  mpv: "9.6",
  pct: "0.30",
  neutrophils: "58.2",
  lymphocytes: "32.4",
  monocytes: "6.5",
  eosinophils: "2.3",
  basophils: "0.6",

  historyAnemia: "Yes",
  familyHistory: "No",
  substanceUse: "No"
};

// Adult reference ranges.
// These are illustrative values and must be replaced by the
// reporting laboratory's own reference intervals when available.
const referenceRanges = {
  hgb: {
    Male: "13.0–17.5",
    Female: "11.9–15.5",
    default: "Male: 13.0–17.5 · Female: 11.9–15.5"
  },
  rbc: {
    Male: "4.06–5.63",
    Female: "3.63–4.92",
    default: "Male: 4.06–5.63 · Female: 3.63–4.92"
  },
  hct: {
    Male: "40.7–50.3",
    Female: "36.1–44.3",
    default: "Male: 40.7–50.3 · Female: 36.1–44.3"
  },
  mcv: { default: "80.0–97.6" },
  mch: { default: "26.7–33.7" },
  mchc: { default: "32.7–35.5" },
  rdw: { default: "12.3–17.0" },
  wbc: { default: "3.6–11.2" },
  plt: { default: "140–440" },
  mpv: { default: "6.8–10.4" },
  pct: { default: "Lab-specific reference range" },
  neutrophils: { default: "38.7–74.5" },
  lymphocytes: { default: "20.0–54.3" },
  monocytes: { default: "4.3–13.5" },
  eosinophils: { default: "0.0–6.0" },
  basophils: { default: "0.0–3.0" }
};

function getReferenceRange(key, sex) {
  const range = referenceRanges[key];

  if (!range) return "";

  return range[sex] || range.default;
}

// Main page
function NewAnalysis() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [isAdditionalOpen, setIsAdditionalOpen] = useState(true);
  const [isDemo, setIsDemo] = useState(false);

  const navigate = useNavigate();

  // Update form values
  function updateField(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setIsDemo(false);
    setError("");
  }

  // Update Yes / No history answers
  function updateHistory(name, value) {
    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setIsDemo(false);
    setError("");
  }

  // Load demo values
  function loadSample() {
    setForm({ ...sampleData });
    setIsDemo(true);
    setError("");
    setIsAdditionalOpen(true);
  }

  // Reset the complete form
  function resetForm() {
    setForm({ ...emptyForm });
    setIsDemo(false);
    setError("");
  }

  // Validate numeric values
  function isValidNumber(key) {
    const value = form[key];

    if (value === "") return false;

    const number = Number(value);

    if (!Number.isFinite(number) || number < 0) {
      return false;
    }

    const isCoreField = coreFields.some(
      ([fieldKey]) => fieldKey === key
    );

    if (isCoreField) {
      return number > 0;
    }

    if (key === "mpv") {
      return number > 0;
    }

    if (key === "pct") {
      return number > 0 && number <= 100;
    }

    return number >= 0 && number <= 100;
  }

  // Count completed features
  const numericCompleted = allCBCFields.filter(
    ([key]) => isValidNumber(key)
  ).length;

  const ageIsValid =
    form.age !== "" &&
    Number.isFinite(Number(form.age)) &&
    Number(form.age) > 0 &&
    Number(form.age) <= 120;

  const demographicCompleted =
    ageIsValid && form.sex !== "" ? 2 : 0;

  const historyCompleted = historyFields.filter(
    ([key]) => form[key] === "Yes" || form[key] === "No"
  ).length;

  const completedFeatures =
    numericCompleted + demographicCompleted + historyCompleted;

  const allFeaturesComplete = completedFeatures === 21;

  const coreCompleted = coreFields.filter(
    ([key]) => isValidNumber(key)
  ).length;

  const additionalCompleted = additionalFields.filter(
    ([key]) => isValidNumber(key)
  ).length;

  // Validate and save record
  function handleSubmit(event) {
    event.preventDefault();

    if (!form.patientName.trim() || !form.recordNumber.trim()) {
      setError("Please enter the patient name and medical record number.");
      return;
    }

    if (!ageIsValid || !form.sex) {
      setError("Please enter a valid age and select the patient's sex.");
      return;
    }

    // Pediatric ranges are not represented by the adult guide below.
    if (Number(form.age) < 18) {
      setError(
        "This reference guide is for adults. Please verify all values against age-specific pediatric laboratory ranges before saving."
      );
      return;
    }

    const invalidField = allCBCFields.find(
      ([key]) => !isValidNumber(key)
    );

    if (invalidField) {
      setError(`Please enter a valid value for ${invalidField[1]}.`);
      return;
    }

    const invalidHistory = historyFields.find(
      ([key]) => form[key] !== "Yes" && form[key] !== "No"
    );

    if (invalidHistory) {
      setError(`Please answer: ${invalidHistory[1]}.`);
      return;
    }

    const differentialTotal = [
      "neutrophils",
      "lymphocytes",
      "monocytes",
      "eosinophils",
      "basophils"
    ].reduce((total, key) => total + Number(form[key]), 0);

    if (differentialTotal > 100) {
      setError(
        "The total of differential white blood cell percentages cannot exceed 100%."
      );
      return;
    }

    const numericData = Object.fromEntries(
      allCBCFields.map(([key]) => [key, Number(form[key])])
    );

    const record = {
      ...form,
      ...numericData,
      age: Number(form.age),

      id: `CBC-${Date.now().toString().slice(-7)}`,
      date: new Date().toISOString().slice(0, 10),

      // The AI model is not connected yet
      status: "Pending model",
      classification: "No ML prediction available",
      confidence: null,

      isDemo
    };

    saveAnalyses([
      record,
      ...getAnalyses()
    ]);

    navigate(`/results/${record.id}`);
  }

  return (
    <motion.form
      className="page-stack new-analysis-page"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Page heading */}
      <div className="form-topline">
        <div>
          <span className="eyebrow">NEW CBC ANALYSIS</span>
          <h2>New CBC Analysis</h2>
          <p className="muted">
            Enter patient demographics and laboratory CBC parameters
            to prepare the screening record.
          </p>
        </div>

        <motion.button
          type="button"
          className="secondary-button"
          onClick={loadSample}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <Sparkles size={16} />
          Load demo data
        </motion.button>
      </div>

      {/* Demo notice */}
      <AnimatePresence>
        {isDemo && (
          <motion.div
            className="demo-banner"
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Info size={17} />
            <span>
              DEMO DATA — These values are examples, not real patient results.
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="analysis-layout">
        <div className="analysis-form-column">

          {/* 01 Patient information */}
          <motion.section
            className="panel form-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <div className="section-title">
              <div className="section-number">01</div>

              <div>
                <h2>Patient Information</h2>
                <p>Patient demographics and clinical details</p>
              </div>

              <User className="section-icon" size={20} />
            </div>

            <div className="form-grid">
              <label className="field">
                <span>Patient Full Name</span>
                <input
                  name="patientName"
                  value={form.patientName}
                  onChange={updateField}
                  placeholder="Enter patient name"
                  autoComplete="off"
                  required
                />
              </label>

              <label className="field">
                <span>Medical Record Number (MRN)</span>
                <input
                  name="recordNumber"
                  value={form.recordNumber}
                  onChange={updateField}
                  placeholder="e.g. CBC-8492"
                  autoComplete="off"
                  required
                />
              </label>

              <label className="field">
                <span>Age (years)</span>
                <input
                  type="number"
                  min="1"
                  max="120"
                  name="age"
                  value={form.age}
                  onChange={updateField}
                  placeholder="Enter age"
                  required
                />
                <small className="field-hint">
                  Adult reference guide starts at 18 years.
                </small>
              </label>

              <div className="field select-field">
                <label htmlFor="patient-sex">
                  Biological Sex
                </label>

                <div className="custom-select-wrap">
                  <select
                    id="patient-sex"
                    name="sex"
                    value={form.sex}
                    onChange={updateField}
                    required
                  >
                    <option value="">Select sex</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>

                  <ChevronDown size={17} />
                </div>

                <small className="field-hint">
                  Used to display selected adult reference ranges.
                </small>
              </div>

              <label className="field clinical-notes-field">
                <span>Clinical Indication / Notes</span>
                <input
                  name="clinicalNotes"
                  value={form.clinicalNotes}
                  onChange={updateField}
                  placeholder="Optional clinical notes"
                />
              </label>
            </div>
          </motion.section>

          {/* 02 Core CBC parameters */}
          <motion.section
            className="panel form-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="section-title">
              <div className="section-number">02</div>

              <div>
                <h2>Complete Blood Count (CBC) Parameters</h2>
                <p>Core hematology indices for the screening model</p>
              </div>

              <ClipboardList className="section-icon" size={20} />
            </div>

            <div className="info-banner">
              <Info size={18} />
              <span>
                Enter the values and units exactly as shown on the
                original laboratory report.
              </span>
            </div>

            <div className="reference-notice">
              <Info size={14} />
              <span>
                Typical adult reference ranges. Always prioritize the
                reporting laboratory's own ranges.
              </span>
            </div>

            <div className="form-grid cbc-grid">
              {coreFields.map(([key, label, unit]) => (
                <CBCInput
                  key={key}
                  name={key}
                  label={label}
                  unit={unit}
                  value={form[key]}
                  onChange={updateField}
                  referenceRange={getReferenceRange(key, form.sex)}
                />
              ))}
            </div>
          </motion.section>

          {/* 03 Additional CBC parameters */}
          <motion.section
            className="panel form-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <div className="section-title">
              <div className="section-number">03</div>

              <div>
                <h2>Additional CBC Parameters</h2>
                <p>Additional laboratory values required by the model</p>
              </div>

              <motion.button
                type="button"
                className="collapse-button"
                onClick={() => setIsAdditionalOpen((previous) => !previous)}
                aria-expanded={isAdditionalOpen}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                {isAdditionalOpen ? "Collapse" : "Expand"}
                <motion.span
                  animate={{ rotate: isAdditionalOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: "inline-flex" }}
                >
                  <ChevronDown size={16} />
                </motion.span>
              </motion.button>
            </div>

            <AnimatePresence initial={false}>
              {isAdditionalOpen && (
                <motion.div
                  className="form-grid cbc-grid additional-fields-grid"
                  initial={{ opacity: 0, height: 0, y: -8 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  style={{ overflow: "hidden" }}
                >
                  {additionalFields.map(([key, label, unit]) => (
                    <CBCInput
                      key={key}
                      name={key}
                      label={label}
                      unit={unit}
                      value={form[key]}
                      onChange={updateField}
                      referenceRange={getReferenceRange(key, form.sex)}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* 04 Medical history */}
          <motion.section
            className="panel form-panel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="section-title">
              <div className="section-number">04</div>

              <div>
                <h2>Medical & Lifestyle History</h2>
                <p>Clinical history information required by the model</p>
              </div>

              <ClipboardList className="section-icon" size={20} />
            </div>

            <div className="history-grid">
              {historyFields.map(([key, label]) => (
                <div className="history-field" key={key}>
                  <span className="history-label">{label}</span>

                  <div className="history-options">
                    {["Yes", "No"].map((option) => (
                      <motion.button
                        key={option}
                        type="button"
                        className={
                          form[key] === option
                            ? `history-option active ${option.toLowerCase()}`
                            : "history-option"
                        }
                        aria-pressed={form[key] === option}
                        onClick={() => updateHistory(key, option)}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                      >
                        {option}
                      </motion.button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Right checklist */}
        <aside className="analysis-side-column">
          <section className="analysis-summary-card">
            <span className="summary-eyebrow">
              21-FEATURE ML CHECKLIST
            </span>

            <h2>
              {allFeaturesComplete
                ? "All features completed"
                : "Complete required inputs"}
            </h2>

            <p className="summary-description">
              Complete the required fields to prepare this record.
            </p>

            <div className="summary-divider" />

            <div className="summary-row">
              <span>Patient</span>
              <strong>{form.patientName || "Not entered"}</strong>
            </div>

            <div className="summary-row">
              <span>Sex & Age</span>
              <strong>
                {form.sex || "Not selected"}
                {form.age ? ` · ${form.age} yrs` : ""}
              </strong>
            </div>

            <div className="summary-row">
              <span>Core CBC Parameters</span>
              <strong>
                {coreCompleted} / 9
                {coreCompleted === 9 && (
                  <CheckCircle2 size={14} />
                )}
              </strong>
            </div>

            <div className="summary-row">
              <span>Additional Parameters</span>
              <strong>
                {additionalCompleted} / 7
                {additionalCompleted === 7 && (
                  <CheckCircle2 size={14} />
                )}
              </strong>
            </div>

            <div className="summary-row">
              <span>Medical History</span>
              <strong>
                {historyCompleted} / 3
                {historyCompleted === 3 && (
                  <CheckCircle2 size={14} />
                )}
              </strong>
            </div>

            <div className="feature-progress">
              <div className="feature-progress-label">
                <span>Feature completion</span>
                <strong>{completedFeatures} / 21</strong>
              </div>

              <div
                className="feature-progress-track"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={21}
                aria-valuenow={completedFeatures}
                aria-label="Feature completion"
              >
                <motion.div
                  className="feature-progress-fill"
                  animate={{
                    width: `${(completedFeatures / 21) * 100}%`
                  }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              </div>
            </div>

            <motion.button
              type="submit"
              className="analysis-submit-button"
              disabled={!allFeaturesComplete}
              whileHover={allFeaturesComplete ? { y: -2 } : {}}
              whileTap={allFeaturesComplete ? { scale: 0.97 } : {}}
            >
              <Save size={17} />
              Save CBC Record
            </motion.button>

            <motion.button
              type="button"
              className="analysis-reset-button"
              onClick={resetForm}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <RotateCcw size={15} />
              Reset Parameters
            </motion.button>
          </section>

          <section className="panel validation-card">
            <div className="validation-heading">
              <ShieldCheckIcon />
              <h3>Validation & Input Integrity</h3>
            </div>

            <p>
              Empty fields are never automatically filled with zero.
              All required model features must be entered before saving.
            </p>

            <p>
              Differential percentages must have a total of 100% or less.
            </p>

            <p>
              Reference ranges are guidance only and do not determine
              the model's prediction.
            </p>
          </section>
        </aside>
      </div>

      {/* Validation error */}
      <AnimatePresence>
        {error && (
          <motion.p
            className="error-text form-error"
            role="alert"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
          >
            <Info size={15} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Bottom actions */}
      <div className="form-footer">
        <p className="muted">
          Saved locally for demonstration. AI prediction is not connected.
        </p>

        <motion.button
          className="primary-button"
          type="submit"
          disabled={!allFeaturesComplete}
          whileHover={allFeaturesComplete ? { y: -2 } : {}}
          whileTap={allFeaturesComplete ? { scale: 0.97 } : {}}
        >
          <Save size={18} />
          Save CBC Record
        </motion.button>
      </div>
    </motion.form>
  );
}

function ShieldCheckIcon() {
  return <Info size={17} />;
}

export default NewAnalysis;
