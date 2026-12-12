import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  AlertTriangle,
  FileText
} from "lucide-react";

import { getAnalysisById } from "../utils/storage";

// CBC parameters displayed in the results page
const markers = [
  ["hgb", "Hemoglobin", "g/dL"],
  ["rbc", "RBC", "10⁶/µL"],
  ["hct", "Hematocrit", "%"],
  ["mcv", "MCV", "fL"],
  ["mch", "MCH", "pg"],
  ["mchc", "MCHC", "g/dL"],
  ["rdw", "RDW", "%"],
  ["wbc", "WBC", "10³/µL"],
  ["plt", "Platelets", "10³/µL"]
];

function Results() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the selected record 
  const record = getAnalysisById(id);

  // Open browser print window to save as PDF
  function printReport() {
    window.print();
  }

  if (!record) {
    return (
      <section className="panel empty-state">
        <h2>Record not found</h2>

        <button
          className="primary-button"
          onClick={() => navigate("/history")}
        >
          Back to history
        </button>
      </section>
    );
  }

  return (
    <div className="page-stack">
      <div className="results-actions">
        <button
          className="back-button"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <button
          className="secondary-button"
          onClick={printReport}
        >
          <Download size={17} />
          Print / Save PDF
        </button>
      </div>

      <section className="panel result-hero">
        <div className="result-icon">
          <FileText size={25} />
        </div>

        <div>
          <span className="eyebrow">
            CBC RECORD • {record.id}
          </span>

          <h2>{record.patientName}</h2>

          <p className="muted">
            Record {record.recordNumber} · {record.age} years ·
            {" "}{record.sex} · {record.date}
          </p>
        </div>

        <span className="status-pill pending">
          {record.status}
        </span>
      </section>

      <section className="warning-panel">
        <AlertTriangle size={20} />

        <div>
          <strong>ML prediction is not available</strong>

          <p>
            This frontend is not connected to a trained machine
            learning model. No anemia classification or confidence
            score has been generated for this record.
          </p>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>CBC parameter summary</h2>
            <p>Values entered for this record</p>
          </div>
        </div>

        <div className="marker-grid">
          {markers.map(([key, label, unit]) => (
            <div className="marker-card" key={key}>
              <span>{label}</span>
              <strong>{record[key] ?? "—"}</strong>
              <small>{unit}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="panel clinical-note">
        <h2>Clinical note</h2>

        <p>
          These values should be interpreted using the laboratory's
          reference intervals and the patient's clinical context.
          This tool does not provide a diagnosis. A qualified
          healthcare professional should review the original
          laboratory report.
        </p>
      </section>
    </div>
  );
}

export default Results;
