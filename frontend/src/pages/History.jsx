import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  FileDown,
  Eye
} from "lucide-react";

import { getAnalyses } from "../utils/storage";

// Patient history page
function History() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const records = useMemo(() => getAnalyses(), []);

  // Filter records using patient name or record ID
  const filtered = records.filter((item) =>
    `${item.patientName} ${item.recordNumber} ${item.id}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  // Export visible records as CSV
  function exportCsv() {
    const headings = [
      "ID",
      "Patient",
      "Record Number",
      "Date",
      "HGB",
      "MCV",
      "Status"
    ];

    const rows = filtered.map((record) => [
      record.id,
      record.patientName,
      record.recordNumber,
      record.date,
      record.hgb,
      record.mcv,
      record.status
    ]);

    const csv = [headings, ...rows]
      .map((row) =>
        row
          .map((cell) =>
            `"${String(cell ?? "").replaceAll('"', '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" })
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = "cbc-patient-history.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="page-stack">
      <div className="welcome-row">
        <div>
          <span className="eyebrow">RECORDS</span>
          <h2>Patient history</h2>
          <p className="muted">
            Search and review saved CBC records.
          </p>
        </div>

        <button
          className="secondary-button"
          onClick={exportCsv}
        >
          <FileDown size={17} />
          Export CSV
        </button>
      </div>

      <section className="panel">
        <div className="history-toolbar">
          <label className="header-search history-search">
            <Search size={17} />

            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by patient name or record ID..."
            />
          </label>

          <span className="muted">
            {filtered.length} record(s)
          </span>
        </div>

        <div className="table-scroll">
          <table>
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
              {filtered.map((record) => (
                <tr key={record.id}>
                  <td>
                    <strong>{record.patientName}</strong>

                    <small className="table-sub">
                      {record.age} years · {record.sex}
                    </small>
                  </td>

                  <td>{record.id}</td>
                  <td>{record.recordNumber}</td>
                  <td>{record.date}</td>
                  <td>{record.hgb}</td>
                  <td>{record.mcv}</td>

                  <td>
                    <span
                      className={`status-pill ${
                        record.status === "Needs review"
                          ? "review"
                          : "pending"
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="table-link"
                      onClick={() =>
                        navigate(`/results/${record.id}`)
                      }
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <p className="empty-state">
            No matching records found.
          </p>
        )}
      </section>
    </div>
  );
}

export default History;
