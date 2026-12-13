import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Printer,
  FileText,
  UserRound,
  CalendarDays,
  Activity,
  AlertCircle,
  Info,
  CheckCircle2,
} from "lucide-react";

import { getAnalysisById } from "../utils/storage";

function getRecordStatus(record) {
  if (record.status === "Needs review") {
    return {
      label: "Needs review",
      className: "review",
    };
  }

  if (record.status === "Pending model") {
    return {
      label: "Pending model",
      className: "pending",
    };
  }

  if (record.isDemo || record.status === "Demo only") {
    return {
      label: "Demo only",
      className: "demo",
    };
  }

  return {
    label: record.status || "Saved record",
    className: "pending",
  };
}

function Results() {
  const { id } = useParams();
  const navigate = useNavigate();

  const record = useMemo(() => {
    return getAnalysisById(decodeURIComponent(id));
  }, [id]);

  const status = record ? getRecordStatus(record) : null;

  const handlePrint = () => {
    window.print();
  };

  if (!record) {
    return (
      <div className="page-stack">
        <motion.div
          className="panel"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="dashboard-empty-state">
            <div className="dashboard-empty-icon">
              <FileText size={28} />
            </div>

            <h3>Analysis Not Found</h3>

            <p>
              The requested CBC analysis could not be found.
              It may have been deleted or the record ID is incorrect.
            </p>

            <button
              className="primary-button"
              onClick={() => navigate("/history")}
            >
              <ArrowLeft size={16} />
              Back to Patient History
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const parameters = [
    { label: "Hemoglobin (HGB)", value: record.hgb, unit: "g/dL" },
    { label: "Red Blood Cells (RBC)", value: record.rbc, unit: "M/µL" },
    { label: "Hematocrit (HCT)", value: record.hct, unit: "%" },
    { label: "Mean Corpuscular Volume (MCV)", value: record.mcv, unit: "fL" },
    { label: "Mean Corpuscular Hemoglobin (MCH)", value: record.mch, unit: "pg" },
    { label: "Mean Corpuscular Hemoglobin Concentration (MCHC)", value: record.mchc, unit: "g/dL" },
    { label: "White Blood Cells (WBC)", value: record.wbc, unit: "K/µL" },
    { label: "Platelets (PLT)", value: record.plt, unit: "K/µL" },
  ];

  return (
    <div className="page-stack results-page">
      <motion.div
        className="welcome-row"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <div className="eyebrow">CBC ANALYSIS REPORT</div>
          <h1>Analysis Results</h1>
          <p className="muted">
            Review the saved patient information and CBC parameters.
          </p>
        </div>

        <div className="results-actions">
          <button
            className="secondary-button"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <button
            className="primary-button"
            onClick={handlePrint}
          >
            <Printer size={16} />
            Print Report
          </button>
        </div>
      </motion.div>

      <motion.section
        className="panel results-patient-panel"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        <div className="panel-heading">
          <div>
            <h2>Patient Information</h2>
            <p>Basic details associated with this CBC record.</p>
          </div>

          <span className={`status-pill ${status.className}`}>
            {status.label}
          </span>
        </div>

        <div className="results-patient-grid">
          <div className="results-patient-item">
            <div className="results-info-icon">
              <UserRound size={18} />
            </div>
            <div>
              <span>Patient Name</span>
              <strong>{record.patientName || "Not provided"}</strong>
            </div>
          </div>

          <div className="results-patient-item">
            <div className="results-info-icon">
              <FileText size={18} />
            </div>
            <div>
              <span>Medical Record</span>
              <strong>{record.recordNumber || "Not provided"}</strong>
            </div>
          </div>

          <div className="results-patient-item">
            <div className="results-info-icon">
              <UserRound size={18} />
            </div>
            <div>
              <span>Age / Sex</span>
              <strong>
                {record.age ?? "N/A"} / {record.sex || "N/A"}
              </strong>
            </div>
          </div>

          <div className="results-patient-item">
            <div className="results-info-icon">
              <CalendarDays size={18} />
            </div>
            <div>
              <span>Analysis Date</span>
              <strong>{record.date || "Not provided"}</strong>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        className="panel results-parameters-panel"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="panel-heading">
          <div>
            <h2>
              <Activity size={19} />
              CBC Parameters
            </h2>
            <p>Recorded complete blood count measurements.</p>
          </div>
        </div>

        <div className="results-parameters-grid">
          {parameters.map((parameter, index) => (
            <div className="result-parameter-card" key={parameter.label}>
              <span className="result-parameter-label">
                {parameter.label}
              </span>

              <div className="result-parameter-value">
                <strong>
                  {parameter.value ?? "N/A"}
                </strong>
                <span>{parameter.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="panel results-interpretation-panel"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <div className="panel-heading">
          <div>
            <h2>
              <FileText size={19} />
              Analysis Interpretation
            </h2>
            <p>Current analysis and model processing information.</p>
          </div>
        </div>

        <div className="results-interpretation-content">
          <div className="results-interpretation-icon">
            {record.classification &&
            record.classification !== "No ML prediction available" ? (
              <AlertCircle size={22} />
            ) : (
              <Info size={22} />
            )}
          </div>

          <div>
            <h3>
              {record.classification || "No ML prediction available"}
            </h3>

            <p>
              {record.status === "Pending model"
                ? "This record has been saved successfully. It is waiting for machine learning model integration and analysis."
                : record.status === "Needs review"
                ? "This record requires review. No confirmed machine learning prediction is available."
                : "This is a demonstration record used for interface testing. Its displayed information should not be considered a clinical diagnosis."}
            </p>

            {record.confidence !== null &&
              record.confidence !== undefined && (
                <div className="results-confidence">
                  <span>Confidence</span>
                  <strong>{record.confidence}%</strong>
                </div>
              )}
          </div>
        </div>

        <div className="results-disclaimer">
          <Info size={16} />
          <p>
            <strong>Important:</strong> This report is for demonstration
            purposes. It does not replace professional medical evaluation
            or laboratory interpretation. No clinical diagnosis is provided
            by this demo interface.
          </p>
        </div>
      </motion.section>

      <div className="results-footer">
        <span>Smart CBC Analyzer</span>
        <span>Record ID: {record.id}</span>
      </div>
    </div>
  );
}

export default Results;
