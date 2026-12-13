import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

import {
  Activity,
  Users,
  ClipboardList,
  AlertCircle,
  Plus,
  ArrowUpRight,
  Clock3,
  Sparkles,
  Info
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

  // Get saved records from local storage
  const analyses = useMemo(() => getAnalyses(), []);

  // Show the latest five records
  const recent = analyses.slice(0, 5);

  // Count unique patients
  const patientsCount = new Set(
    analyses.map((item) => item.recordNumber || item.patientName)
  ).size;

  // Count records requiring clinical review
  const reviewCount = analyses.filter(
    (item) => item.status === "Needs review"
  ).length;

  // Dashboard entrance animation
  const sectionAnimation = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 }
  };

  // Get accurate status label and style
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

  return (
    <motion.div
      className="page-stack dashboard-page"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.09
          }
        }
      }}
    >
      {/* Welcome section */}
      <motion.div
        className="welcome-row"
        variants={sectionAnimation}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div>
          <span className="eyebrow">YOUR WORKSPACE</span>

          <h2>Good day, Doctor</h2>

          <p className="muted">
            Here is an overview of your CBC screening activity.
          </p>
        </div>

        <motion.button
          type="button"
          className="primary-button"
          onClick={() => navigate("/new-analysis")}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          <Plus size={18} />
          New CBC Analysis
        </motion.button>
      </motion.div>

      {/* Dashboard statistics */}
      <motion.div
        className="stats-grid"
        variants={sectionAnimation}
        transition={{ duration: 0.4 }}
      >
        <StatCard
          label="Patients screened"
          value={patientsCount}
          note="Based on available records"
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
          value={reviewCount}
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
      </motion.div>

      {/* Charts and ML engine */}
      <motion.div
        className="dashboard-grid"
        variants={sectionAnimation}
        transition={{ duration: 0.4 }}
      >
        <ChartCard
          title="Anemia pattern distribution"
          subtitle="Illustrative weekly data — not real model output"
        >
          <div className="chart-demo-note">
            <Info size={15} />
            <span>Demo visualization only</span>
          </div>

          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={270}>
              <BarChart
                data={chartData}
                barGap={5}
                margin={{
                  top: 10,
                  right: 10,
                  left: -15,
                  bottom: 0
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e8eef5"
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8291a3", fontSize: 12 }}
                  dy={8}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8291a3", fontSize: 11 }}
                />

                <Tooltip
                  cursor={{ fill: "rgba(40, 120, 185, 0.05)" }}
                  contentStyle={{
                    border: "1px solid #e5edf4",
                    borderRadius: "12px",
                    boxShadow: "0 8px 25px rgba(31, 65, 100, 0.08)",
                    fontSize: "12px"
                  }}
                />

                <Legend
                  wrapperStyle={{
                    fontSize: "11px",
                    paddingTop: "12px"
                  }}
                />

                <Bar
                  dataKey="iron"
                  name="Iron pattern"
                  fill="#2878b9"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={28}
                  isAnimationActive
                  animationDuration={900}
                />

                <Bar
                  dataKey="b12"
                  name="B12/Folate pattern"
                  fill="#75b8dc"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={28}
                  isAnimationActive
                  animationDuration={1100}
                />

                <Bar
                  dataKey="normal"
                  name="Normal range"
                  fill="#a7d7c5"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={28}
                  isAnimationActive
                  animationDuration={1300}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* ML integration status */}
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

          <motion.div
            className="engine-mark"
            animate={{ y: [0, -4, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Activity size={30} />
            <Sparkles className="engine-sparkle" size={15} />
          </motion.div>

          <h3>Model not connected yet</h3>

          <p className="muted">
            The interface is ready to send CBC values to the
            machine learning API when it becomes available.
          </p>

          <div className="engine-info">
            <span>
              <span className="engine-status-dot" />
              API status
            </span>
            <strong>Not configured</strong>
          </div>

          <div className="engine-info">
            <span>Prediction confidence</span>
            <strong>Unavailable</strong>
          </div>

          <div className="engine-footer">
            <Clock3 size={14} />
            Waiting for backend integration
          </div>
        </section>
      </motion.div>

      {/* Recent patient analyses */}
      <motion.section
        className="panel recent-analyses-panel"
        variants={sectionAnimation}
        transition={{ duration: 0.4 }}
      >
        <div className="panel-heading">
          <div>
            <h2>Recent CBC analyses</h2>
            <p>Latest records saved in this browser</p>
          </div>

          <motion.button
            type="button"
            className="text-button"
            onClick={() => navigate("/history")}
            whileHover={{ x: 3 }}
          >
            View all <ArrowUpRight size={16} />
          </motion.button>
        </div>

        {recent.length > 0 ? (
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
                {recent.map((item, index) => {
                  const status = getRecordStatus(item);

                  return (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.06,
                        duration: 0.25
                      }}
                    >
                      <td>
                        <strong>
                          {item.patientName || "Unknown"}
                        </strong>
                      </td>

                      <td>{item.id}</td>
                      <td>{item.date || "—"}</td>
                      <td>{item.hgb ?? "—"}</td>
                      <td>{item.mcv ?? "—"}</td>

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
                          className="table-link"
                          onClick={() =>
                            navigate(
                              `/results/${encodeURIComponent(item.id)}`
                            )
                          }
                        >
                          View
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <motion.div
            className="dashboard-empty-state"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="dashboard-empty-icon">
              <ClipboardList size={25} />
            </div>

            <strong>No analyses yet</strong>

            <p>
              Your saved CBC records will appear here.
              Start by creating your first record.
            </p>

            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate("/new-analysis")}
            >
              <Plus size={16} />
              Create first analysis
            </button>
          </motion.div>
        )}
      </motion.section>
    </motion.div>
  );
}

export default Dashboard;
