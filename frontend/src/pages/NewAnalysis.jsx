import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Save, Info } from "lucide-react";

import CBCInput from "../components/CBCInput";
import { getAnalyses, saveAnalyses } from "../utils/storage";

// Empty form values 
const emptyForm = {
  patientName: "",
  recordNumber: "",
  age: "",
  sex: "Female",
  hgb: "",
  rbc: "",
  hct: "",
  mcv: "",
  mch: "",
  mchc: "",
  rdw: "",
  wbc: "",
  plt: ""
};

// CBC fields and their units 
const fields = [
  ["hgb", "Hemoglobin (HGB)", "g/dL"],
  ["rbc", "Red Blood Cells (RBC)", "10⁶/µL"],
  ["hct", "Hematocrit (HCT)", "%"],
  ["mcv", "Mean Corpuscular Volume (MCV)", "fL"],
  ["mch", "Mean Corpuscular Hemoglobin (MCH)", "pg"],
  ["mchc", "Mean Corpuscular Hemoglobin Concentration (MCHC)", "g/dL"],
  ["rdw", "Red Cell Distribution Width (RDW)", "%"],
  ["wbc", "White Blood Cells (WBC)", "10³/µL"],
  ["plt", "Platelets (PLT)", "10³/µL"]
];

function NewAnalysis() {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Update a form field 
  function updateField(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  // Fill the form with example values
  function loadSample() {
    setForm({
      patientName: "Sample Patient",
      recordNumber: "DEMO-001",
      age: "28",
      sex: "Female",
      hgb: "10.4",
      rbc: "4.1",
      hct: "33",
      mcv: "76",
      mch: "24",
      mchc: "31",
      rdw: "15.8",
      wbc: "6.2",
      plt: "280"
    });

    setError("");
  }

  // Validate and save the CBC record
  function handleSubmit(event) {
    event.preventDefault();

    const numericValues = fields.map(([key]) =>
      Number(form[key])
    );

    if (
      numericValues.some(
        (value) => !Number.isFinite(value) || value <= 0
      )
    ) {
      setError(
        "Please enter valid positive numbers for all CBC parameters."
      );
      return;
    }

    if (
      !Number.isFinite(Number(form.age)) ||
      Number(form.age) <= 0 ||
      Number(form.age) > 120
    ) {
      setError("Please enter a valid patient age.");
      return;
    }

    const record = {
      ...form,

      // Convert numeric inputs from strings to numbers
      ...Object.fromEntries(
        fields.map(([key]) => [key, Number(form[key])])
      ),

      age: Number(form.age),
      id: `CBC-${Date.now().toString().slice(-7)}`,
      date: new Date().toISOString().slice(0, 10),

      // No prediction until the ML model is connected
      status: "Pending model",
      classification: "No ML prediction available",
      confidence: null
    };

    // Save record locally 
    const updatedRecords = [
      record,
      ...getAnalyses()
    ];

    saveAnalyses(updatedRecords);

    navigate(`/results/${record.id}`);
  }

  return (
    <form className="page-stack" onSubmit={handleSubmit}>
      <div className="form-topline">
        <div>
          <span className="eyebrow">NEW RECORD</span>
          <h2>Patient & CBC information</h2>
          <p className="muted">
            Complete the required fields before submitting the record.
          </p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={loadSample}
        >
          Load sample data
        </button>
      </div>

      <section className="panel form-panel">
        <div className="section-title">
          <div className="section-number">01</div>

          <div>
            <h2>Patient information</h2>
            <p>Basic patient details</p>
          </div>
        </div>

        <div className="form-grid">
          <label className="field">
            <span>Patient full name</span>
            <input
              name="patientName"
              value={form.patientName}
              onChange={updateField}
              placeholder="Enter patient name"
              required
            />
          </label>

          <label className="field">
            <span>Medical record number</span>
            <input
              name="recordNumber"
              value={form.recordNumber}
              onChange={updateField}
              placeholder="e.g. MR-1024"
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
          </label>

          <label className="field">
            <span>Biological sex</span>
            <select
              name="sex"
              value={form.sex}
              onChange={updateField}
            >
              <option>Female</option>
              <option>Male</option>
              <option>Other / not specified</option>
            </select>
          </label>
        </div>
      </section>

      <section className="panel form-panel">
        <div className="section-title">
          <div className="section-number">02</div>

          <div>
            <h2>Complete blood count</h2>
            <p>
              Enter values exactly as shown on the laboratory report
            </p>
          </div>
        </div>

        <div className="info-banner">
          <Info size={18} />
          <span>
            Units must match the laboratory report. Reference intervals
            can vary by laboratory, age, sex and clinical context.
          </span>
        </div>

        <div className="form-grid cbc-grid">
          {fields.map(([key, label, unit]) => (
            <CBCInput
              key={key}
              name={key}
              label={label}
              unit={unit}
              value={form[key]}
              onChange={updateField}
            />
          ))}
        </div>
      </section>

      {error && (
        <p className="error-text form-error">{error}</p>
      )}

      <div className="form-footer">
        <p className="muted">
          This record is stored locally for demonstration.
        </p>

        <button className="primary-button" type="submit">
          <Save size={18} />
          Save CBC record
        </button>
      </div>
    </form>
  );
}

export default NewAnalysis;
