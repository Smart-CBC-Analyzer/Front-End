import { useState } from "react";

import {
  Activity,
  Eye,
  EyeOff,
  ShieldCheck,
  Droplet,
  Microscope,
  LoaderCircle,
  ArrowRight,
  Sparkles,
  LockKeyhole,
  Mail
} from "lucide-react";

import { motion, AnimatePresence } from "motion/react";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    setError("");
    setLoading(true);

    // Demo login only
    try {
      onLogin();
    } catch (err) {
      setError("Unable to sign in. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="login-page">

      {/* Left branding panel */}
      <motion.section
        className="login-brand-panel"
        initial={{ opacity: 0, x: -35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Decorative background */}
        <div className="login-decoration login-decoration-one" />
        <div className="login-decoration login-decoration-two" />
        <div className="login-decoration login-decoration-three" />

        <div className="login-brand">
          <motion.div
            className="brand-icon"
            initial={{ scale: 0.7, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.2,
              type: "spring"
            }}
          >
            <Activity size={23} />
          </motion.div>

          <div>
            <strong>Smart CBC Analyzer</strong>
            <span>INTELLIGENT HEALTHCARE</span>
          </div>
        </div>

        <div className="brand-message">
          <span className="eyebrow light">
            SMART HEALTHCARE PLATFORM
          </span>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Understand blood
            <em> results smarter.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            A smart screening platform that helps organize
            CBC results and explore possible anemia patterns.
          </motion.p>

          <div className="feature-points">
            {[
              {
                icon: Droplet,
                label: "CBC Analysis & Insights"
              },
              {
                icon: Microscope,
                label: "AI-assisted Screening"
              },
              {
                icon: ShieldCheck,
                label: "Organized Patient Records"
              }
            ].map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  className="login-feature"
                  key={feature.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.4 + index * 0.12,
                    duration: 0.35
                  }}
                >
                  <span className="feature-icon">
                    <Icon size={18} />
                  </span>

                  <span>{feature.label}</span>

                  <Sparkles
                    size={13}
                    className="feature-sparkle"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        <p className="panel-footnote">
          Intelligent tools. Better health insights.
        </p>
      </motion.section>

      {/* Right login panel */}
      <motion.section
        className="login-form-panel"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <div className="login-card">

          <motion.div
            className="mobile-brand"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Activity size={25} />
            Smart CBC Analyzer
          </motion.div>

          <div className="login-heading">
            <span className="eyebrow">
              WELCOME BACK
            </span>

            <h2>Sign in to your account</h2>

            <p className="muted">
              Enter your details to access your dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Email */}
            <div className="login-field">
              <label htmlFor="login-email">
                Email address
              </label>

              <div className="login-input-wrap">
                <Mail size={18} />

                <input
                  id="login-email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="login-field">
              <label htmlFor="login-password">
                Password
              </label>

              <div className="login-input-wrap password-wrap">
                <LockKeyhole size={18} />

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={showPassword ? "visible" : "hidden"}
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.7 }}
                      transition={{ duration: 0.15 }}
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
            </div>

            {/* Error message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  className="login-error-message"
                  initial={{ opacity: 0, height: 0, y: -5 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  role="alert"
                >
                  <span>!</span>
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit */}
            <motion.button
              type="submit"
              className="primary-button full-button login-submit"
              whileHover={!loading ? { y: -2 } : {}}
              whileTap={!loading ? { scale: 0.98 } : {}}
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={18}
                    className="login-spinner"
                  />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight size={18} />
                </>
              )}
            </motion.button>
          </form>

          <div className="login-note">
            <ShieldCheck size={17} />
            <span>Secure access to your workspace</span>
          </div>

          <div className="login-demo-note">
            <span className="demo-indicator" />
            Demo access — authentication API not connected yet.
          </div>

          <p className="login-disclaimer">
            Smart CBC Analyzer is a screening support tool,
            not a replacement for professional medical diagnosis.
          </p>

        </div>
      </motion.section>

    </main>
  );
}

export default Login;
