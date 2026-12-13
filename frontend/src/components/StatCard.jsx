import { motion } from "motion/react";

// Reusable statistics card
function StatCard({
  label,
  value,
  note,
  icon: Icon,
  tone = "blue"
}) {
  return (
    <motion.article
      className="stat-card"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        ease: "easeOut"
      }}
      whileHover={{
        y: -5,
        transition: { duration: 0.2 }
      }}
    >
      <motion.div
        className={`stat-icon ${tone}`}
        aria-hidden="true"
        whileHover={{
          rotate: -8,
          scale: 1.1
        }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {Icon && <Icon size={20} />}
      </motion.div>

      <p>{label}</p>

      <motion.strong
        className="stat-value"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.3 }}
      >
        {value}
      </motion.strong>

      {note && (
        <motion.span
          className="stat-note"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {note}
        </motion.span>
      )}
    </motion.article>
  );
}

export default StatCard;
