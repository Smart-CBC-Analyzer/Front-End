import { useState } from "react";
import {
  Activity,
  Eye,
  EyeOff,
  ShieldCheck,
  Droplet,
  Microscope
} from "lucide-react";
import { motion } from "motion/react";

// Login page
function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Handle login form submission
  function handleSubmit(event) {
    event.preventDefault();

    // Demo validation only
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setError("");
    onLogin();
  }

  return (
    <div className="login-page">
      <section className="login-brand-panel">
        <div className="login-brand">
          <div className="brand-icon">
            <Droplet />
          </div>
          <strong>Smart CBC Analyzer</strong>
        </div>

        <div className="brand-message">
          <span className="eyebrow light">
            INTELLIGENT CBC SCREENING
          </span>

          <h1>
            Smarter insights.
            <br />
            <em>Better decisions.</em>
          </h1>

          <p>
            A clinical support platform that helps healthcare
            teams review complete blood count data.
          </p>

          <div className="feature-points">
            <span>
              <ShieldCheck size={18} />
              Structured CBC review
            </span>

            <span>
              <Activity size={18} />
              Clear result summaries
            </span>

            <span>
              <Microscope size={18} />
              ML-ready workflow
            </span>
          </div>
        </div>

        <p className="panel-footnote">
          A screening support tool — not a replacement for
          clinical judgment.
        </p>
      </section>

      <section className="login-form-panel">
        <motion.div
          className="login-card"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="mobile-brand">
            <Droplet />
            Smart CBC Analyzer
          </div>

          <span className="eyebrow">WELCOME BACK</span>

          <h2>Sign in to your account</h2>

          <p className="muted">
            Enter your details to access your workspace.
          </p>

          <form onSubmit={handleSubmit}>
            <label className="field">
              <span>Email address</span>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@hospital.com"
                required
              />
            </label>

            <label className="field">
              <span>Password</span>

              <div className="password-wrap">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </label>

            {error && <p className="error-text">{error}</p>}

            <button
              className="primary-button full-button"
              type="submit"
            >
              Sign in
            </button>
          </form>

          <div className="login-note">
            <ShieldCheck size={17} />
            <span>Secure access for authorized medical staff</span>
          </div>

          <p className="login-disclaimer">
            Demo interface. Connect institutional authentication
            before real deployment.
          </p>
        </motion.div>
      </section>
    </div>
  );
}

export default Login;
