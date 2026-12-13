import { useMemo, useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

import {
  Search,
  FileDown,
  Eye,
  ClipboardList,
  SearchX,
  FileSpreadsheet,
  X,
  ArrowRight
} from "lucide-react";

import { getAnalyses } from "../utils/storage";

// Return an accurate status label and CSS class
function getRecordStatus(record) {
  if (record.status === "Needs review") {
    return { label: "Needs review", className: "review" };
  }

  if (record.status === "Pending model") {
    return { label: "Pending model", className: "pending" };
  }

  if (record.isDemo || record.status === "Demo only") {
    return { label: "Demo only", className: "demo" };
  }

  return {
    label: record.status || "Saved record",
    className: "pending"
  };
}

// Patient history page
function History() {
  const [query, setQuery] = useState("");
  const [records, setRecords] = useState(() => getAnalyses());

  const navigate = useNavigate();
  const location = useLocation();

  // Refresh records when the user returns to this page
  useEffect(() => {
    setRecords(getAnalyses());
  }, [location.key]);

  // Filter records using patient information
  const filtered = useMemo(() => {
    const searchValue = query.trim().toLowerCase();

    return records.filter((item) => {
      const searchableValues = [
        item.patientName,
        item.recordNumber,
        item.id,
        item.status,
        item.classification
      ];

      return searchableValues.some((value) =>
        String(value ?? "").toLowerCase().includes(searchValue)
      );
    });
  }, [records, query]);

  // Export visible records as CSV
  function exportCsv() {
    if (filtered.length === 0) return;

    const headings = [
      "ID",
      "Patient",
      "Record Number",
      "Date",
      "Age",
      "Sex",
      "HGB",
      "MCV",
      "Status"
    ];

    const rows = filtered.map((record) => [
      record.id,
      record.patientName,
      record.recordNumber,
      record.date,
      record.age,
      record.sex,
      record.hgb,
      record.mcv,
      record.status
    ]);

    // Escape CSV values safely
    const escapeCell = (cell) => {
      let value = String(cell ?? "");

      // Prevent spreadsheet formula execution
      if (/^[=+\-@\t\r]/.test(value)) {
        value = `'${value}`;
      }

      return `"${value.replaceAll('"', '""')}"`;
    };

    const csv = [headings, ...rows]
      .map((row) => row.map(escapeCell).join(","))
      .join("\n");

    // Add BOM for Excel compatibility
    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "cbc-patient-history.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <motion.div
      className="page-stack history-page"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Page heading */}
      <div className="welcome-row">
        <div>
          <span className="eyebrow">RECORDS MANAGEMENT</span>

          <h2>Patient history</h2>

          <p className="muted">
            Search and review saved CBC records.
          </p>
        </div>

        <motion.button
          type="button"
          className="secondary-button history-export-button"
          onClick={exportCsv}
          disabled={filtered.length === 0}
          whileHover={filtered.length > 0 ? { y: -2 } : {}}
          whileTap={filtered.length > 0 ? { scale: 0.97 } : {}}
        >
          <FileDown size={17} />
          Export CSV
        </motion.button>
      </div>

      {/* Records table */}
      <motion.section
        className="panel history-panel"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
      >
        {/* Search toolbar */}
        <div className="history-toolbar">
          <div className="history-search-area">
            <label className="history-search">
              <Search
                className="history-search-icon"
                size={18}
              />

              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search patients, records or CBC ID..."
                aria-label="Search patient records"
                autoComplete="off"
              />

              <AnimatePresence>
                {query && (
                  <motion.button
                    type="button"
                    className="history-clear-search"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X size={15} />
                  </motion.button>
                )}
              </AnimatePresence>
            </label>

            <span className="history-search-hint">
              Search by patient name, medical record, CBC ID or status
            </span>
          </div>

          <div className="history-record-count">
            <span className="history-count-number">
              {filtered.length}
            </span>

            <span>
              {filtered.length === 1 ? "record found" : "records found"}
            </span>
          </div>
        </div>

        {/* Results table */}
        {filtered.length > 0 ? (
          <div className="table-scroll history-table-scroll">
            <table className="history-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Record ID</th>
                  <th>Medical record</th>
                  <th>Date</th>
                  <th>HGB</th>
                  <th>MCV</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <AnimatePresence mode="popLayout">
                  {filtered.map((record, index) => {
                    const status = getRecordStatus(record);

                    return (
                      <motion.tr
                        key={record.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{
                          duration: 0.22,
                          delay: index * 0.035
                        }}
                      >
                        <td>
                          <div className="history-patient-cell">
                            <div className="patient-avatar">
                              {(record.patientName || "U")
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <div>
                              <strong>
                                {record.patientName || "Unknown"}
                              </strong>

                              <small className="table-sub">
                                {record.age ?? "—"} years ·{" "}
                                {record.sex || "—"}
                              </small>
                            </div>
                          </div>
                        </td>

                        <td>
                          <span className="record-id-text">
                            {record.id}
                          </span>
                        </td>

                        <td>{record.recordNumber || "—"}</td>
                        <td>{record.date || "—"}</td>
                        <td>{record.hgb ?? "—"}</td>
                        <td>{record.mcv ?? "—"}</td>

                        <td>
                          <span
                            className={`status-pill ${status.className}`}
                          >
                            {status.label}
                          </span>
                        </td>

                        <td>
                          <button
                            type="button"
                            className="table-link history-view-button"
                            onClick={() =>
                              navigate(
                                `/results/${encodeURIComponent(record.id)}`
                              )
                            }
                            aria-label={`View record ${record.id}`}
                          >
                            <Eye size={15} />
                            View
                          </button>
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        ) : (
          <motion.div
            className="history-empty-state"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="history-empty-icon">
              {records.length === 0 ? (
                <ClipboardList size={25} />
              ) : (
                <SearchX size={25} />
              )}
            </div>

            <h3>
              {records.length === 0
                ? "No patient records yet"
                : "No matching records"}
            </h3>

            <p>
              {records.length === 0
                ? "Your saved CBC analyses will appear here once you create your first record."
                : "We couldn't find any records matching your search. Try another patient name or CBC ID."}
            </p>

            {query && records.length > 0 && (
              <div className="history-search-term">
                <Search size={13} />
                <span>{query}</span>
              </div>
            )}

            {records.length === 0 ? (
              <button
                type="button"
                className="primary-button history-empty-button"
                onClick={() => navigate("/new-analysis")}
              >
                <FileSpreadsheet size={16} />
                Create first analysis
                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="button"
                className="history-empty-clear"
                onClick={() => setQuery("")}
              >
                Clear search
                <ArrowRight size={14} />
              </button>
            )}
          </motion.div>
        )}

        {/* Table footer */}
        {filtered.length > 0 && (
          <div className="history-table-footer">
            <span>
              Showing {filtered.length} of {records.length} saved records
            </span>

            <span>
              <ClipboardList size={14} />
              Stored locally
            </span>
          </div>
        )}
      </motion.section>
    </motion.div>
  );
}

export default History;
