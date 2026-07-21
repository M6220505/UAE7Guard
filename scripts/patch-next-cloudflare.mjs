import { readFile, writeFile } from "node:fs/promises"
import { resolve } from "node:path"

const loggerPath = resolve(
  "node_modules/next/dist/server/dev/browser-logs/file-logger.js",
)

const original = await readFile(loggerPath, "utf8")

if (original.includes('require("fs")') || original.includes("require('fs')")) {
  const replacement = `"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class FileLogger {
  initialize() {}
  formatTimestamp() { return ""; }
  formatLogEntry() { return ""; }
  scheduleFlush() {}
  getLogQueue() { return []; }
  flush() {}
  enqueueLog() {}
  log() {}
  logServer() {}
  logBrowser() {}
  forceFlush() {}
  destroy() {}
}
let fileLogger = null;
function getFileLogger() {
  if (!fileLogger) fileLogger = new FileLogger();
  return fileLogger;
}
function test__resetFileLogger() { fileLogger = null; }
exports.FileLogger = FileLogger;
exports.getFileLogger = getFileLogger;
exports.test__resetFileLogger = test__resetFileLogger;
`
  await writeFile(loggerPath, replacement)
}
