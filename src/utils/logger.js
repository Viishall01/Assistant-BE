const fs = require("fs");
const path = require("path");

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, "../../logs");
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

// Custom logger utility
const logger = {
  info: (message, meta = {}) => {
    const log = {
      timestamp: new Date().toISOString(),
      level: "INFO",
      message,
      meta,
    };
    console.log(JSON.stringify(log));
    writeToFile("info.log", log);
  },

  error: (message, meta = {}) => {
    const log = {
      timestamp: new Date().toISOString(),
      level: "ERROR",
      message,
      meta,
    };
    console.error(JSON.stringify(log));
    writeToFile("error.log", log);
  },

  warn: (message, meta = {}) => {
    const log = {
      timestamp: new Date().toISOString(),
      level: "WARN",
      message,
      meta,
    };
    console.warn(JSON.stringify(log));
    writeToFile("warn.log", log);
  },

  debug: (message, meta = {}) => {
    if (process.env.NODE_ENV === "development") {
      const log = {
        timestamp: new Date().toISOString(),
        level: "DEBUG",
        message,
        meta,
      };
      console.debug(JSON.stringify(log));
      writeToFile("debug.log", log);
    }
  },
};

const writeToFile = (filename, log) => {
  const logFile = path.join(logsDir, filename);
  fs.appendFileSync(logFile, JSON.stringify(log) + "\n");
};

module.exports = logger;
