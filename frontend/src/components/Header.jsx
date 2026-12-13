import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router-dom";

import {
  Bell,
  Search,
  CheckCheck,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  Info,
  X,
  Sparkles,
  UserRound,
  FileSearch,
  ArrowUpRight,
  Clock3,
  SearchX
} from "lucide-react";

import { getAnalyses } from "../utils/storage";

// Demo notifications - connect to real application events later
const initialNotifications = [
  {
    id: 1,
    title: "Analysis saved",
    message: "CBC record saved successfully.",
    time: "Just now",
    type: "success",
    read: false
  },
  {
    id: 2,
    title: "Missing parameters",
    message: "Complete the required CBC inputs before analysis.",
    time: "5 minutes ago",
    type: "warning",
    read: false
  },
  {
    id: 3,
    title: "Report ready",
    message: "Your PDF report is ready to view.",
    time: "Yesterday",
    type: "info",
    read: true
  }
];

const notificationIcons = {
  success: CheckCircle2,
  warning: AlertTriangle,
  info: FileCheck,
  error: AlertTriangle
};

function formatDate(date) {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return String(date);
  }

  return parsedDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function getStatusLabel(record) {
  if (record.status === "Needs review") return "Needs review";
  if (record.status === "Pending model") return "Pending model";
  if (record.isDemo || record.status === "Demo only") return "Demo record";

  return record.status || "Saved record";
}

function Header({ title, subtitle }) {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [analyses, setAnalyses] = useState(() => getAnalyses());

  const notificationRef = useRef(null);
  const searchRef = useRef(null);
  const searchInputRef = useRef(null);

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Search patient names, record numbers, analysis IDs and statuses
  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];

    return analyses
      .filter((record) => {
        const searchableValues = [
          record.patientName,
          record.recordNumber,
          record.id,
          record.status,
          record.classification
        ];

        return searchableValues.some((value) =>
          String(value ?? "")
            .toLowerCase()
            .includes(normalizedQuery)
        );
      })
      .slice(0, 6);
  }, [analyses, normalizedQuery]);

  // Refresh saved records when search opens
  function openSearch() {
    setAnalyses(getAnalyses());
    setIsSearchOpen(true);
  }

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }

      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setIsSearchOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        setIsSearchOpen(false);
        searchInputRef.current?.blur();
      }

      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setIsOpen(false);
        openSearch();
        searchInputRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Mark one notification as read
  function markAsRead(id) {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  }

  // Mark all notifications as read
  function markAllAsRead() {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true }))
    );
  }

  // Remove one notification
  function removeNotification(id) {
    setNotifications((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  function getNotificationIcon(type) {
    return notificationIcons[type] || Info;
  }

  // Open selected analysis
  function handleResultClick(record) {
    setIsSearchOpen(false);
    setSearchQuery("");
    navigate(`/results/${encodeURIComponent(record.id)}`);
  }

  // Open first result using Enter
  function handleSearchKeyDown(event) {
    if (event.key === "Enter" && searchResults.length > 0) {
      handleResultClick(searchResults[0]);
    }
  }

  // Clear search input
  function clearSearch() {
    setSearchQuery("");
    searchInputRef.current?.focus();
  }

  return (
    <motion.header
      className="top-header"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="header-heading">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="header-actions">

        {/* =====================================
            GLOBAL SEARCH
        ===================================== */}

        <div
          className={`header-search-wrapper ${
            isSearchOpen ? "search-is-open" : ""
          }`}
          ref={searchRef}
        >
          <label
            className="header-search"
            htmlFor="header-global-search"
          >
            <Search
              size={18}
              className="header-search-icon"
            />

            <input
              ref={searchInputRef}
              id="header-global-search"
              type="search"
              placeholder="Search patients, records..."
              aria-label="Search patients and CBC records"
              aria-expanded={isSearchOpen}
              aria-controls="header-search-results"
              autoComplete="off"
              value={searchQuery}
              onFocus={openSearch}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setIsSearchOpen(true);
              }}
              onKeyDown={handleSearchKeyDown}
            />

            {searchQuery ? (
              <button
                type="button"
                className="search-clear-button"
                aria-label="Clear search"
                onClick={clearSearch}
              >
                <X size={15} />
              </button>
            ) : (
              <span className="search-shortcut">⌘ K</span>
            )}
          </label>

          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                className="search-dropdown"
                id="header-search-results"
                role="region"
                aria-label="Search results"
                initial={{
                  opacity: 0,
                  y: -9,
                  scale: 0.98
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}
                exit={{
                  opacity: 0,
                  y: -7,
                  scale: 0.98
                }}
                transition={{
                  duration: 0.18,
                  ease: "easeOut"
                }}
              >
                {/* Search dropdown heading */}
                <div className="search-dropdown-heading">
                  <div>
                    <span className="search-overline">
                      SMART CBC SEARCH
                    </span>

                    <h3>
                      {normalizedQuery
                        ? "Search results"
                        : "Find a patient"}
                    </h3>
                  </div>

                  {normalizedQuery && (
                    <span className="search-result-count">
                      {searchResults.length} found
                    </span>
                  )}
                </div>

                {/* Initial state */}
                {!normalizedQuery ? (
                  <div className="search-initial-state">
                    <div className="search-state-icon">
                      <Search size={23} />
                    </div>

                    <strong>
                      What are you looking for?
                    </strong>

                    <p>
                      Search by patient name, record number,
                      or CBC analysis ID.
                    </p>

                    <div className="search-hints">
                      <span>
                        <UserRound size={13} />
                        Patient
                      </span>

                      <span>
                        <FileSearch size={13} />
                        CBC ID
                      </span>

                      <span>
                        <Clock3 size={13} />
                        Records
                      </span>
                    </div>
                  </div>

                ) : searchResults.length > 0 ? (

                  /* Matching results */
                  <div className="search-results-list">
                    <div className="search-results-label">
                      MATCHING RECORDS
                    </div>

                    {searchResults.map((record, index) => (
                      <motion.button
                        type="button"
                        key={record.id}
                        className="search-result-item"
                        onClick={() =>
                          handleResultClick(record)
                        }
                        initial={{
                          opacity: 0,
                          y: 7
                        }}
                        animate={{
                          opacity: 1,
                          y: 0
                        }}
                        transition={{
                          delay: index * 0.035
                        }}
                      >
                        <div className="search-result-avatar">
                          <UserRound size={19} />
                        </div>

                        <div className="search-result-info">
                          <strong>
                            {record.patientName ||
                              "Unnamed patient"}
                          </strong>

                          <span className="search-result-id">
                            {record.id || "No analysis ID"}

                            <span className="search-result-separator">
                              •
                            </span>

                            {record.recordNumber ||
                              "No record number"}
                          </span>

                          <span className="search-result-date">
                            <Clock3 size={12} />
                            {formatDate(record.date)}
                          </span>
                        </div>

                        <div className="search-result-end">
                          <span className="search-result-status">
                            {getStatusLabel(record)}
                          </span>

                          <ArrowUpRight size={16} />
                        </div>
                      </motion.button>
                    ))}
                  </div>

                ) : (

                  /* No results state */
                  <motion.div
                    className="search-no-results"
                    initial={{
                      opacity: 0,
                      y: 8
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    transition={{
                      duration: 0.25
                    }}
                  >
                    <div className="search-no-results-illustration">
                      <div className="search-state-icon no-result-icon">
                        <SearchX size={25} />
                      </div>

                      <span className="search-no-results-sparkle">
                        <Sparkles size={14} />
                      </span>
                    </div>

                    <strong>
                      No results found
                    </strong>

                    <p>
                      We couldn't find any patients or CBC records
                      matching
                      <span className="search-query-highlight">
                        {" "}"{searchQuery.trim()}"
                      </span>.
                    </p>

                    <span className="search-no-results-hint">
                      Try another patient name or record number.
                    </span>

                    <button
                      type="button"
                      className="search-try-again"
                      onClick={clearSearch}
                    >
                      <X size={14} />
                      Clear search
                    </button>
                  </motion.div>
                )}

                {/* Search footer */}
                <div className="search-dropdown-footer">
                  <span>
                    <Search size={13} />
                    Search across saved CBC records
                  </span>

                  <span>
                    <kbd>ESC</kbd>
                    to close
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* =====================================
            NOTIFICATION CENTER
        ===================================== */}

        <div
          className="notification-wrapper"
          ref={notificationRef}
        >
          <motion.button
            type="button"
            className={`icon-button notification-trigger ${
              isOpen ? "notification-active" : ""
            }`}
            aria-label={`Notifications, ${unreadCount} unread`}
            aria-expanded={isOpen}
            aria-haspopup="true"
            onClick={() =>
              setIsOpen((previous) => !previous)
            }
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
          >
            <motion.span
              animate={
                unreadCount > 0
                  ? {
                      rotate: [0, -12, 12, -8, 8, 0]
                    }
                  : { rotate: 0 }
              }
              transition={{
                duration: 0.6,
                repeat: unreadCount > 0 ? Infinity : 0,
                repeatDelay: 5
              }}
              className="notification-bell-icon"
            >
              <Bell size={19} />
            </motion.span>

            <AnimatePresence>
              {unreadCount > 0 && (
                <motion.span
                  className="notification-badge"
                  key={unreadCount}
                  initial={{
                    scale: 0,
                    opacity: 0
                  }}
                  animate={{
                    scale: 1,
                    opacity: 1
                  }}
                  exit={{
                    scale: 0,
                    opacity: 0
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 15
                  }}
                >
                  {unreadCount > 9 ? "9+" : unreadCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="notification-dropdown"
                role="dialog"
                aria-label="Notification center"
                initial={{
                  opacity: 0,
                  y: -14,
                  scale: 0.94
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}
                exit={{
                  opacity: 0,
                  y: -10,
                  scale: 0.96
                }}
                transition={{
                  type: "spring",
                  stiffness: 330,
                  damping: 25
                }}
              >
                <div className="notification-panel-top">
                  <div className="notification-illustration">
                    <motion.span
                      className="notification-illustration-icon"
                      animate={{
                        rotate: [0, -7, 7, 0]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatDelay: 2
                      }}
                    >
                      <Bell size={25} />
                    </motion.span>

                    <Sparkles
                      className="notification-sparkle"
                      size={13}
                    />
                  </div>

                  <div className="notification-heading">
                    <span className="notification-overline">
                      SMART CBC UPDATES
                    </span>

                    <h3>Notifications</h3>

                    <p>
                      {unreadCount > 0
                        ? "You have updates waiting for you."
                        : "You're all caught up!"}
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    className="notification-close"
                    aria-label="Close notifications"
                    onClick={() => setIsOpen(false)}
                    whileHover={{
                      rotate: 90,
                      scale: 1.08
                    }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X size={17} />
                  </motion.button>
                </div>

                <div className="notification-toolbar">
                  <div>
                    Recent activity

                    <span className="notification-total">
                      {notifications.length}
                    </span>
                  </div>

                  {unreadCount > 0 && (
                    <button
                      type="button"
                      className="mark-all-button"
                      onClick={markAllAsRead}
                    >
                      <CheckCheck size={14} />
                      Mark all as read
                    </button>
                  )}
                </div>

                <div className="notification-list">
                  <AnimatePresence mode="popLayout">
                    {notifications.length > 0 ? (
                      notifications.map((item, index) => {
                        const Icon = getNotificationIcon(
                          item.type
                        );

                        return (
                          <motion.article
                            key={item.id}
                            className={`notification-item ${
                              item.read
                                ? "is-read"
                                : "is-unread"
                            }`}
                            initial={{
                              opacity: 0,
                              x: 18,
                              scale: 0.97
                            }}
                            animate={{
                              opacity: 1,
                              x: 0,
                              scale: 1
                            }}
                            exit={{
                              opacity: 0,
                              x: -18,
                              height: 0,
                              marginBottom: 0
                            }}
                            transition={{
                              duration: 0.22,
                              delay: index * 0.045
                            }}
                            layout
                          >
                            <div
                              className={`notification-icon ${item.type}`}
                            >
                              <Icon size={19} />
                            </div>

                            <div className="notification-content">
                              <div className="notification-title-row">
                                <strong>{item.title}</strong>

                                {!item.read && (
                                  <span className="unread-dot" />
                                )}
                              </div>

                              <p>{item.message}</p>

                              <div className="notification-meta">
                                <span className="notification-time">
                                  {item.time}
                                </span>

                                {!item.read && (
                                  <button
                                    type="button"
                                    className="notification-read-button"
                                    onClick={() =>
                                      markAsRead(item.id)
                                    }
                                  >
                                    Mark as read
                                  </button>
                                )}
                              </div>
                            </div>

                            <motion.button
                              type="button"
                              className="notification-remove"
                              aria-label={`Remove ${item.title}`}
                              onClick={() =>
                                removeNotification(item.id)
                              }
                              whileHover={{ scale: 1.12 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <X size={15} />
                            </motion.button>
                          </motion.article>
                        );
                      })
                    ) : (
                      <motion.div
                        className="notification-empty"
                        initial={{
                          opacity: 0,
                          y: 10
                        }}
                        animate={{
                          opacity: 1,
                          y: 0
                        }}
                        exit={{ opacity: 0 }}
                      >
                        <div className="empty-bell">
                          <Bell size={27} />
                          <Sparkles size={13} />
                        </div>

                        <strong>All caught up!</strong>

                        <p>
                          No notifications right now.
                          New updates will appear here.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="notification-footer">
                  <div>
                    <span className="footer-status-dot" />
                    Smart CBC Analyzer
                  </div>

                  <span>Updates & alerts</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* =====================================
            USER PROFILE
        ===================================== */}

        <div className="user-chip">
          <div className="avatar">DR</div>

          <div>
            <strong>Doctor</strong>
            <span>Medical staff</span>
          </div>
        </div>
      </div>
    </motion.header>
  );
}

export default Header;
