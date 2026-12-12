import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  Users,
  ClipboardList,
  AlertCircle,
  Plus,
  ArrowUpRight
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

import { chartData } from "../data/mockData";
import { getAnalyses } from "../utils/storage";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";

// Main dashboard page
function Dashboard() {
  const navigate = useNavigate();

  // Get saved records 
  const analyses = useMemo(() => getAnalyses(), []);
  const recent = analyses.slice(0, 5);

  return (
    <div className="page-stack">
      <div className="welcome-row">
        <div>
          <span className="eyebrow">YOUR WORKSPACE</span>

          <h2>Good day, Doctor</h2>

          <p className="muted">
            Here is an overview of your CBC screening activity.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/new-analysis")}
        >
          <Plus size={18} />
          New CBC Analysis
        </button>
      </div>

      <div className="stats-grid">
        <StatCard
          label="Patients screened"
          value={analyses.length + 126}
          note="Demo dashboard count"
          icon={Users}
        />

        <StatCard
          label="Saved analyses"
          value={analyses.length}
          note="Available in this browser"
          icon={ClipboardList}
          tone="purple"
        />

        <StatCard
          label="Needs review"
          value={
            analyses.filter(
              (item) => item.status === "Needs review"
            ).length
          }
          note="Requires clinician review"
          icon={AlertCircle}
          tone="orange"
        />

        <StatCard
          label="Screening engine"
          value="Not connected"
          note="ML API connection pending"
          icon={Activity}
          tone="green"
        />
      </div>

      <div className="dashboard-grid">
        <ChartCard
          title="Anemia pattern distribution"
          subtitle="Illustrative weekly data — not real model output"
        >
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={270}>
              <BarChart data={chartData} barGap={5}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e8eef5"
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip />
                <Legend />

                <Bar
                  dataKey="iron"
                  name="Iron pattern"
                  fill="#2878b9"
                  radius={[4, 4, 0, 0]}
                />

                <Bar
                  dataKey="b12"
                  name="B12/Folate pattern"
                  fill="#75b8dc"
                  radius={[4, 4, 0, 0]}
                />

                <Bar
                  dataKey="normal"
                  name="Normal range"
                  fill="#a7d7c5"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <section className="panel engine-panel">
          <div className="panel-heading">
            <div>
              <h2>ML screening engine</h2>
              <p>Integration status</p>
            </div>

            <span className="status-pill pending">
              Pending
            </span>
          </div>

          <div className="engine-mark">
            <Activity size={30} />
          </div>

          <h3>Model not connected yet</h3>

          <p className="muted">
            The interface is ready to send CBC values to the
            machine learning API when it becomes available.
          </p>

          <div className="engine-info">
            <span>API status</span>
            <strong>Not configured</strong>
          </div>

          <div className="engine-info">
            <span>Prediction confidence</span>
            <strong>Unavailable</strong>
          </div>
        </section>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Recent CBC analyses</h2>
            <p>Latest records saved in this browser</p>
          </div>

          <button
            className="text-button"
            onClick={() => navigate("/history")}
          >
            View all <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Record ID</th>
                <th>Date</th>
                <th>HGB</th>
                <th>MCV</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {recent.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.patientName}</strong></td>
                  <td>{item.id}</td>
                  <td>{item.date}</td>
                  <td>{item.hgb}</td>
                  <td>{item.mcv}</td>
                  <td>
                    <span
                      className={`status-pill ${
                        item.status === "Needs review"
                          ? "review"
                          : "pending"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="table-link"
                      onClick={() => navigate(`/results/${item.id}`)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {recent.length === 0 && (
          <p className="empty-state">
            No analyses yet. Start a new CBC analysis.
          </p>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
