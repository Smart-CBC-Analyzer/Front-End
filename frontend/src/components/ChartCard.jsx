import { motion } from "motion/react";

// Reusable wrapper for dashboard charts
function ChartCard({
  title,
  subtitle,
  children,
  className = ""
}) {
  return (
    <motion.section
      className={`panel chart-panel ${className}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        ease: "easeOut"
      }}
    >
      <div className="panel-heading">
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.35 }}
      >
        {children}
      </motion.div>
    </motion.section>
  );
}

export default ChartCard;
