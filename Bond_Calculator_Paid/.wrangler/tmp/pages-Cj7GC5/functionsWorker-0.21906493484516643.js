var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
__name(notImplementedClass, "notImplementedClass");

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  static {
    __name(this, "PerformanceEntry");
  }
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
var PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
  static {
    __name(this, "PerformanceMark");
  }
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
};
var PerformanceMeasure = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceMeasure");
  }
  entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceResourceTiming");
  }
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
var PerformanceObserverEntryList = class {
  static {
    __name(this, "PerformanceObserverEntryList");
  }
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
var Performance = class {
  static {
    __name(this, "Performance");
  }
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
var PerformanceObserver = class {
  static {
    __name(this, "PerformanceObserver");
  }
  __unenv__ = true;
  static supportedEntryTypes = [];
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
if (!("__unenv__" in performance)) {
  const proto = Performance.prototype;
  for (const key of Object.getOwnPropertyNames(proto)) {
    if (key !== "constructor" && !(key in performance)) {
      const desc = Object.getOwnPropertyDescriptor(proto, key);
      if (desc) {
        Object.defineProperty(performance, key, desc);
      }
    }
  }
}
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/console.mjs
import { Writable } from "node:stream";

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/mock/noop.mjs
var noop_default = Object.assign(() => {
}, { __unenv__: true });

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/console.mjs
var _console = globalThis.console;
var _ignoreErrors = true;
var _stderr = new Writable();
var _stdout = new Writable();
var log = _console?.log ?? noop_default;
var info = _console?.info ?? log;
var trace = _console?.trace ?? info;
var debug = _console?.debug ?? log;
var table = _console?.table ?? log;
var error = _console?.error ?? log;
var warn = _console?.warn ?? error;
var createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
var clear = _console?.clear ?? noop_default;
var count = _console?.count ?? noop_default;
var countReset = _console?.countReset ?? noop_default;
var dir = _console?.dir ?? noop_default;
var dirxml = _console?.dirxml ?? noop_default;
var group = _console?.group ?? noop_default;
var groupEnd = _console?.groupEnd ?? noop_default;
var groupCollapsed = _console?.groupCollapsed ?? noop_default;
var profile = _console?.profile ?? noop_default;
var profileEnd = _console?.profileEnd ?? noop_default;
var time = _console?.time ?? noop_default;
var timeEnd = _console?.timeEnd ?? noop_default;
var timeLog = _console?.timeLog ?? noop_default;
var timeStamp = _console?.timeStamp ?? noop_default;
var Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
var _times = /* @__PURE__ */ new Map();
var _stdoutErrorHandler = noop_default;
var _stderrErrorHandler = noop_default;

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs
var workerdConsole = globalThis["console"];
var {
  assert,
  clear: clear2,
  // @ts-expect-error undocumented public API
  context,
  count: count2,
  countReset: countReset2,
  // @ts-expect-error undocumented public API
  createTask: createTask2,
  debug: debug2,
  dir: dir2,
  dirxml: dirxml2,
  error: error2,
  group: group2,
  groupCollapsed: groupCollapsed2,
  groupEnd: groupEnd2,
  info: info2,
  log: log2,
  profile: profile2,
  profileEnd: profileEnd2,
  table: table2,
  time: time2,
  timeEnd: timeEnd2,
  timeLog: timeLog2,
  timeStamp: timeStamp2,
  trace: trace2,
  warn: warn2
} = workerdConsole;
Object.assign(workerdConsole, {
  Console,
  _ignoreErrors,
  _stderr,
  _stderrErrorHandler,
  _stdout,
  _stdoutErrorHandler,
  _times
});
var console_default = workerdConsole;

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console
globalThis.console = console_default;

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint") });

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream = class {
  static {
    __name(this, "ReadStream");
  }
  fd;
  isRaw = false;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
};

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream = class {
  static {
    __name(this, "WriteStream");
  }
  fd;
  columns = 80;
  rows = 24;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  clearLine(dir3, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x, y, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count3, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  write(str, encoding, cb) {
    if (str instanceof Uint8Array) {
      str = new TextDecoder().decode(str);
    }
    try {
      console.log(str);
    } catch {
    }
    cb && typeof cb === "function" && cb();
    return false;
  }
};

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION = "22.14.0";

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
var Process = class _Process extends EventEmitter {
  static {
    __name(this, "Process");
  }
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  // --- event emitter ---
  emitWarning(warning, type, code) {
    console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  // --- stdio (lazy initializers) ---
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  // --- cwd ---
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  // --- dummy props and getters ---
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return `v${NODE_VERSION}`;
  }
  get versions() {
    return { node: NODE_VERSION };
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  // --- noop methods ---
  ref() {
  }
  unref() {
  }
  // --- unimplemented methods ---
  umask() {
    throw createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw createNotImplementedError("process.kill");
  }
  abort() {
    throw createNotImplementedError("process.abort");
  }
  dlopen() {
    throw createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw createNotImplementedError("process.openStdin");
  }
  assert() {
    throw createNotImplementedError("process.assert");
  }
  binding() {
    throw createNotImplementedError("process.binding");
  }
  // --- attached interfaces ---
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
  // --- undefined props ---
  mainModule = void 0;
  domain = void 0;
  // optional
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  // internals
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var workerdProcess = getBuiltinModule("node:process");
var unenvProcess = new Process({
  env: globalProcess.env,
  hrtime,
  // `nextTick` is available from workerd process v1
  nextTick: workerdProcess.nextTick
});
var { exit, features, platform } = workerdProcess;
var {
  _channel,
  _debugEnd,
  _debugProcess,
  _disconnect,
  _events,
  _eventsCount,
  _exiting,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _handleQueue,
  _kill,
  _linkedBinding,
  _maxListeners,
  _pendingMessage,
  _preload_modules,
  _rawDebug,
  _send,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  arch,
  argv,
  argv0,
  assert: assert2,
  availableMemory,
  binding,
  channel,
  chdir,
  config,
  connected,
  constrainedMemory,
  cpuUsage,
  cwd,
  debugPort,
  disconnect,
  dlopen,
  domain,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exitCode,
  finalization,
  getActiveResourcesInfo,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getMaxListeners,
  getuid,
  hasUncaughtExceptionCaptureCallback,
  hrtime: hrtime3,
  initgroups,
  kill,
  listenerCount,
  listeners,
  loadEnvFile,
  mainModule,
  memoryUsage,
  moduleLoadList,
  nextTick,
  off,
  on,
  once,
  openStdin,
  permission,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  reallyExit,
  ref,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  send,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setMaxListeners,
  setSourceMapsEnabled,
  setuid,
  setUncaughtExceptionCaptureCallback,
  sourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  throwDeprecation,
  title,
  traceDeprecation,
  umask,
  unref,
  uptime,
  version,
  versions
} = unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert: assert2,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
globalThis.process = process_default;

// lib/admin-resend.js
var encoder = new TextEncoder();
var hex = /* @__PURE__ */ __name((buffer) => Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, "0")).join(""), "hex");
async function resendCode(input, env2, adminUid, reply3) {
  if (typeof input.reference !== "string" || !/^BOND-TEST-[a-f0-9-]{36}$/.test(input.reference)) {
    return reply3({ message: "Select a valid test payment." }, 400);
  }
  const secret = env2.PAYSTACK_TEST_SECRET_KEY;
  const apiKey = env2.RESEND_API_KEY;
  const from = env2.ACCESS_CODE_FROM_EMAIL;
  if (!secret?.startsWith("sk_test_") || !apiKey || !from) {
    return reply3({ message: "Access-code email is not configured." }, 503);
  }
  const db = env2.BUYER_ACCESS;
  const payment = await db.prepare(
    "SELECT buyer_id, email FROM test_checkout WHERE reference = ? AND paid_at IS NOT NULL"
  ).bind(input.reference).first();
  if (!payment) return reply3({ message: "Only confirmed test payments can receive a code." }, 404);
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const code = hex(await crypto.subtle.sign("HMAC", key, encoder.encode("bond-test-access:" + payment.buyer_id)));
  const hash = hex(await crypto.subtle.digest("SHA-256", encoder.encode(code)));
  const access = await db.prepare(`
    SELECT 1 FROM buyer_access AS access
    JOIN test_checkout AS checkout ON checkout.reference = access.payment_reference
    WHERE access.code_hash = ? AND checkout.buyer_id = ? AND checkout.paid_at IS NOT NULL
  `).bind(hash, payment.buyer_id).first();
  if (!access) return reply3({ message: "The original access code is no longer registered." }, 409);
  const attempt = crypto.randomUUID();
  const claim = await db.prepare(`
    INSERT INTO admin_code_resends (id, reference, buyer_id, admin_uid)
    SELECT ?, ?, ?, ?
    WHERE NOT EXISTS (
      SELECT 1 FROM admin_code_resends
      WHERE buyer_id = ? AND requested_at > datetime('now', '-1 minute')
    )
  `).bind(attempt, input.reference, payment.buyer_id, adminUid, payment.buyer_id).run();
  if (claim.meta.changes !== 1) {
    return reply3({ message: "A resend was already requested. Wait one minute before trying again." }, 429);
  }
  let outcome = "unknown";
  let providerId = null;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
        "Idempotency-Key": "bond-access-" + attempt
      },
      body: JSON.stringify({
        from,
        to: [payment.email],
        subject: "Your Bond Calculator SA test access code",
        text: "Here is your existing test access code:\n\n" + code + "\n\nOpen https://bond-calculator-sa-paid.pages.dev/ to use it. Keep your code private."
      }),
      signal: AbortSignal.timeout(1e4)
    });
    if (response.ok) {
      const result = await response.json();
      if (typeof result.id === "string" && result.id) {
        providerId = result.id;
        outcome = "accepted";
      }
    } else if (response.status >= 400 && response.status < 500) {
      outcome = "rejected";
    }
  } catch {
  }
  try {
    await db.prepare("UPDATE admin_code_resends SET outcome = ?, provider_id = ? WHERE id = ?").bind(outcome, providerId, attempt).run();
  } catch {
    const message = outcome === "accepted" ? "Email accepted for delivery. The audit record could not be updated." : "Delivery status could not be logged. Check the email provider before retrying.";
    return reply3({ message }, outcome === "accepted" ? 200 : 502);
  }
  if (outcome === "accepted") return reply3({ message: "Email accepted for delivery." });
  if (outcome === "rejected") return reply3({ message: "The email provider rejected the resend." }, 502);
  return reply3({ message: "Email status is unknown. Check the email provider before retrying." }, 502);
}
__name(resendCode, "resendCode");

// api/admin-payments.js
var firebaseKey = "AIzaSyBvty0zxAUekqgSBOWGYsK426met1isiAo";
var productionOrigin = "https://bond-calculator-sa-paid.pages.dev";
var reply = /* @__PURE__ */ __name((body, status = 200) => Response.json(body, {
  status,
  headers: { "Cache-Control": "private, no-store" }
}), "reply");
async function onRequestPost({ request, env: env2 }) {
  if (new URL(request.url).origin !== productionOrigin || request.headers.get("Origin") !== productionOrigin) {
    return reply({ message: "Open the paid site to use the admin panel." }, 403);
  }
  const adminUid = env2.ADMIN_FIREBASE_UID?.trim();
  if (!adminUid || !env2.BUYER_ACCESS) {
    return reply({ message: "The admin panel is not configured." }, 503);
  }
  const token = request.headers.get("Authorization")?.match(/^Bearer (\S+)$/)?.[1];
  if (!token || token.length > 8192) {
    return reply({ message: "Sign in to continue." }, 401);
  }
  try {
    const response = await fetch(
      "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + firebaseKey,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken: token }),
        signal: AbortSignal.timeout(8e3)
      }
    );
    if (response.status === 400 || response.status === 401) {
      return reply({ message: "Your sign-in session expired. Sign in again." }, 401);
    }
    if (!response.ok) throw new Error("Firebase lookup failed");
    const user = (await response.json()).users?.[0];
    if (!user?.emailVerified || user.disabled || user.localId !== adminUid) {
      return reply({ message: "This account does not have admin access." }, 403);
    }
    if (request.headers.get("Content-Type")?.startsWith("application/json")) {
      const input = await request.json().catch(() => null);
      if (input?.action !== "resend") return reply({ message: "Invalid admin action." }, 400);
      return await resendCode(input, env2, user.localId, reply);
    }
    const db = env2.BUYER_ACCESS;
    const [summary, recent] = await db.batch([
      db.prepare(`
        SELECT COUNT(*) AS total, COUNT(paid_at) AS confirmed
        FROM test_checkout
      `),
      db.prepare(`
        SELECT checkout.reference, checkout.email, checkout.paid_at, checkout.created_at,
          CASE WHEN checkout.paid_at IS NOT NULL THEN checkout.buyer_id END AS owner_uid,
          (SELECT COALESCE(SUM(attempts), 0) FROM access_owner_mismatches
           WHERE payment_reference = checkout.reference) AS blocked_attempts
        FROM test_checkout AS checkout
        ORDER BY created_at DESC, reference DESC
        LIMIT 50
      `)
    ]);
    return reply({ summary: summary.results[0], payments: recent.results });
  } catch {
    return reply({ message: "The admin request could not be completed. Try again shortly." }, 502);
  }
}
__name(onRequestPost, "onRequestPost");

// api/rates.js
var sarbUrl = "https://custom.resbank.co.za/SarbWebApi/WebIndicators/HomePageRates";
var rateCodes = { repo: "MMRD002A", prime: "MMRD000A" };
var headers = { "Cache-Control": "no-store" };
async function onRequestGet() {
  try {
    const response = await fetch(sarbUrl, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8e3)
    });
    if (!response.ok) throw new Error("SARB request failed");
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error("Unexpected SARB response");
    const rates = {};
    for (const [name, code] of Object.entries(rateCodes)) {
      const row = rows.find((item) => item?.TimeseriesCode === code);
      const raw = row?.Value;
      const value = Number(raw);
      const date = row?.Date;
      if (typeof raw !== "number" && (typeof raw !== "string" || !raw.trim()) || !Number.isFinite(value) || value < 0 || value > 100 || typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
        throw new Error("Invalid SARB series " + code);
      }
      rates[name] = { value, date };
    }
    return Response.json(rates, { headers });
  } catch (error3) {
    console.error("SARB rates unavailable", error3.message);
    return Response.json({ error: "SARB rates unavailable" }, { status: 502, headers });
  }
}
__name(onRequestGet, "onRequestGet");

// api/test-checkout.js
var origin = "https://bond-calculator-sa-paid.pages.dev";
var firebaseKey2 = "AIzaSyBvty0zxAUekqgSBOWGYsK426met1isiAo";
var amount = 2500;
var currency = "ZAR";
var headers2 = { "Cache-Control": "private, no-store" };
var bytes = /* @__PURE__ */ __name((value) => new TextEncoder().encode(value), "bytes");
var hex2 = /* @__PURE__ */ __name((buffer) => [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join(""), "hex");
var reply2 = /* @__PURE__ */ __name((value, status = 200) => Response.json(value, { status, headers: headers2 }), "reply");
async function lookupBuyer(token) {
  const response = await fetch(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + firebaseKey2,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken: token }),
      signal: AbortSignal.timeout(8e3)
    }
  );
  if (!response.ok) return null;
  return (await response.json()).users?.[0] ?? null;
}
__name(lookupBuyer, "lookupBuyer");
async function paystack(secret, path, body) {
  const response = await fetch("https://api.paystack.co/transaction/" + path, {
    method: body ? "POST" : "GET",
    headers: { Authorization: "Bearer " + secret, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : void 0,
    signal: AbortSignal.timeout(1e4)
  });
  const result = await response.json();
  if (!response.ok || result.status !== true) throw new Error("Paystack request failed");
  return result.data;
}
__name(paystack, "paystack");
async function accessCode(secret, buyerId) {
  const key = await crypto.subtle.importKey("raw", bytes(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex2(await crypto.subtle.sign("HMAC", key, bytes("bond-test-access:" + buyerId)));
}
__name(accessCode, "accessCode");
async function onRequestPost2({ request, env: env2 }) {
  if (request.headers.get("Origin") !== origin || new URL(request.url).origin !== origin) {
    return reply2({ message: "Open the main paid account page to test checkout." }, 403);
  }
  const secret = env2.PAYSTACK_TEST_SECRET_KEY;
  if (!secret?.startsWith("sk_test_")) {
    return reply2({ message: "Test checkout is unavailable." }, 503);
  }
  const token = request.headers.get("Authorization")?.match(/^Bearer (\S+)$/)?.[1];
  if (!token || token.length > 8192) return reply2({ message: "Sign in again to continue." }, 401);
  try {
    const buyer = await lookupBuyer(token);
    if (buyer?.emailVerified !== true || buyer.disabled || !buyer.localId || !buyer.email) {
      return reply2({ message: "Sign in with a verified email address to use test checkout." }, 403);
    }
    const input = await request.json().catch(() => null);
    if (!["start", "verify"].includes(input?.action)) return reply2({ message: "Invalid checkout request." }, 400);
    const db = env2.BUYER_ACCESS;
    const paid = await db.prepare("SELECT reference FROM test_checkout WHERE buyer_id = ? AND paid_at IS NOT NULL LIMIT 1").bind(buyer.localId).first();
    if (paid) return reply2({ code: await accessCode(secret, buyer.localId), reference: paid.reference });
    if (input.action === "start") {
      const reference = "BOND-TEST-" + crypto.randomUUID();
      await db.prepare("INSERT INTO test_checkout (reference, buyer_id, email) VALUES (?, ?, ?)").bind(reference, buyer.localId, buyer.email).run();
      const data2 = await paystack(secret, "initialize", {
        email: buyer.email,
        amount: String(amount),
        currency,
        reference,
        callback_url: origin + "/account",
        channels: ["card"]
      });
      const checkout = new URL(data2.authorization_url);
      if (data2.reference !== reference || checkout.origin !== "https://checkout.paystack.com") {
        throw new Error("Invalid checkout response");
      }
      return reply2({ checkout: checkout.href, reference });
    }
    if (typeof input.reference !== "string" || !/^BOND-TEST-[a-f0-9-]{36}$/.test(input.reference)) {
      return reply2({ message: "A test payment reference is required." }, 400);
    }
    const order = await db.prepare("SELECT reference, email FROM test_checkout WHERE reference = ? AND buyer_id = ?").bind(input.reference, buyer.localId).first();
    if (!order) return reply2({ message: "That payment does not belong to this account." }, 404);
    const data = await paystack(secret, "verify/" + encodeURIComponent(order.reference));
    if (data.status !== "success") return reply2({ message: "Payment is not confirmed yet." }, 409);
    if (data.domain !== "test" || data.reference !== order.reference || data.amount !== amount || data.currency !== currency || data.customer?.email?.toLowerCase() !== order.email.toLowerCase()) {
      return reply2({ message: "Payment details did not match this test order." }, 409);
    }
    const code = await accessCode(secret, buyer.localId);
    const hash = hex2(await crypto.subtle.digest("SHA-256", bytes(code)));
    await db.batch([
      db.prepare("INSERT INTO buyer_access (code_hash, payment_reference) VALUES (?, ?) ON CONFLICT(code_hash) DO NOTHING").bind(hash, order.reference),
      db.prepare("UPDATE test_checkout SET paid_at = CURRENT_TIMESTAMP WHERE reference = ? AND paid_at IS NULL").bind(order.reference)
    ]);
    return reply2({ code, reference: order.reference });
  } catch {
    return reply2({ message: "Checkout could not be completed. Please try again." }, 502);
  }
}
__name(onRequestPost2, "onRequestPost");

// ../calculator-page.js
var calculator = new TextDecoder().decode(Uint8Array.from(atob("PCFkb2N0eXBlIGh0bWw+CjxodG1sIGxhbmc9ImVuLVpBIj4KPGhlYWQ+CiAgPG1ldGEgY2hhcnNldD0idXRmLTgiPgogIDxtZXRhIG5hbWU9InZpZXdwb3J0IiBjb250ZW50PSJ3aWR0aD1kZXZpY2Utd2lkdGgsIGluaXRpYWwtc2NhbGU9MSI+CiAgPG1ldGEgbmFtZT0idGhlbWUtY29sb3IiIGNvbnRlbnQ9IiNmN2YzZWQiPgogIDxsaW5rIHJlbD0ibWFuaWZlc3QiIGhyZWY9Ii4vbWFuaWZlc3Qud2VibWFuaWZlc3QiPgogIDxsaW5rIHJlbD0iYXBwbGUtdG91Y2gtaWNvbiIgaHJlZj0iLi9pY29ucy9ib25kLTE4MC5wbmciPgogIDx0aXRsZT5Cb25kQ2xhcml0eTwvdGl0bGU+CiAgPHN0eWxlPgogICAgKiB7IGJveC1zaXppbmc6IGJvcmRlci1ib3g7IH0KICAgIFtoaWRkZW5dIHsgZGlzcGxheTogbm9uZSAhaW1wb3J0YW50OyB9CiAgICBib2R5IHsKICAgICAgbWFyZ2luOiAwOwogICAgICBiYWNrZ3JvdW5kOiAjZjdmM2VkOwogICAgICBjb2xvcjogIzMwMmMyOTsKICAgICAgZm9udDogMTZweC8xLjUgc3lzdGVtLXVpLCBzYW5zLXNlcmlmOwogICAgfQogICAgbWFpbiB7IG1heC13aWR0aDogNzYwcHg7IG1hcmdpbjogYXV0bzsgcGFkZGluZzogY2xhbXAoMTZweCwgNXZ3LCA0MHB4KSAxNHB4OyB9CiAgICBoMSwgaDIgeyBtYXJnaW46IDA7IGxpbmUtaGVpZ2h0OiAxLjI7IH0KICAgIGgxIHsgbWFyZ2luLWJvdHRvbTogMjBweDsgZm9udC1zaXplOiBjbGFtcCgxLjhyZW0sIDd2dywgMi42cmVtKTsgbGV0dGVyLXNwYWNpbmc6IC0uMDM1ZW07IH0KICAgIGgyIHsgZm9udC1zaXplOiAxLjE1cmVtOyB9CiAgICBzZWN0aW9uLCBmb3JtLCBhcnRpY2xlIHsKICAgICAgbWFyZ2luOiAwIDAgMTZweDsKICAgICAgcGFkZGluZzogY2xhbXAoMTZweCwgNHZ3LCAyNHB4KTsKICAgICAgYm9yZGVyOiAxcHggc29saWQgI2RlZDZjYzsKICAgICAgYm9yZGVyLXJhZGl1czogMThweDsKICAgICAgYmFja2dyb3VuZDogI2ZmZmRmYTsKICAgIH0KICAgIC5ncmlkIHsgZGlzcGxheTogZ3JpZDsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiBtaW5tYXgoMCwgMWZyKTsgZ2FwOiAxNHB4OyB9CiAgICAucmVzdWx0cyB7IGFsaWduLWl0ZW1zOiBzdGFydDsgZ2FwOiAwIDE0cHg7IH0KICAgIGxhYmVsIHsgZGlzcGxheTogYmxvY2s7IGZvbnQtd2VpZ2h0OiA2NTA7IH0KICAgIGlucHV0LCBidXR0b24geyBmb250OiBpbmhlcml0OyBtaW4taGVpZ2h0OiA0OHB4OyBib3JkZXItcmFkaXVzOiAxMHB4OyB9CiAgICBpbnB1dCB7CiAgICAgIGRpc3BsYXk6IGJsb2NrOwogICAgICB3aWR0aDogMTAwJTsKICAgICAgbWFyZ2luLXRvcDogNnB4OwogICAgICBwYWRkaW5nOiA5cHggMTJweDsKICAgICAgYm9yZGVyOiAxcHggc29saWQgIzhhN2M3MDsKICAgICAgYmFja2dyb3VuZDogI2ZmZmNmODsKICAgICAgY29sb3I6IGluaGVyaXQ7CiAgICB9CiAgICBidXR0b24gewogICAgICBwYWRkaW5nOiA4cHggMTRweDsKICAgICAgYm9yZGVyOiAxcHggc29saWQgI2E2NGYzYzsKICAgICAgYmFja2dyb3VuZDogI2E2NGYzYzsKICAgICAgY29sb3I6IHdoaXRlOwogICAgICBmb250LXdlaWdodDogNjUwOwogICAgICBjdXJzb3I6IHBvaW50ZXI7CiAgICB9CiAgICBidXR0b246ZGlzYWJsZWQgeyBvcGFjaXR5OiAuNTU7IGN1cnNvcjogZGVmYXVsdDsgfQogICAgLnNlY29uZGFyeSB7IGJhY2tncm91bmQ6ICNmZmZkZmE7IGNvbG9yOiAjYTY0ZjNjOyB9CiAgICAuYWN0aW9ucyB7IGRpc3BsYXk6IGZsZXg7IGZsZXgtd3JhcDogd3JhcDsgZ2FwOiA4cHg7IH0KICAgICNib25kLWZvcm0gaDIgeyBtYXJnaW4tYm90dG9tOiAxNnB4OyB9CiAgICAjYm9uZC1mb3JtIGJ1dHRvbiB7IHdpZHRoOiAxMDAlOyBtYXJnaW4tdG9wOiA4cHg7IH0KICAgIC5wcmltZS1vcHRpb25zIHsgZGlzcGxheTogZ3JpZDsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoMywgbWlubWF4KDAsIDFmcikpOyBnYXA6IDZweDsgfQogICAgI2JvbmQtZm9ybSAucHJpbWUtb3B0aW9ucyBidXR0b24geyBwYWRkaW5nLWlubGluZTogNHB4OyB9CiAgICAucHJpbWUtb3B0aW9ucyBidXR0b25bYXJpYS1wcmVzc2VkPSJ0cnVlIl0geyBiYWNrZ3JvdW5kOiAjZjNlNGRjOyB9CiAgICAjcHJpbWUtYWRqdXN0bWVudCB7IG1hcmdpbi10b3A6IDEwcHg7IH0KICAgICNib25kLWZvcm0gYnV0dG9uW3R5cGU9InN1Ym1pdCJdIHsgbWFyZ2luLXRvcDogMThweDsgfQogICAgI3JhdGVzIHsgbWFyZ2luLXRvcDogMTRweDsgfQogICAgI3JhdGVzID4gZGl2IHsgcGFkZGluZzogMTBweCAxMnB4OyBib3JkZXItcmFkaXVzOiAxMHB4OyBiYWNrZ3JvdW5kOiAjZjdmM2VkOyB9CiAgICAubm90ZSwgc21hbGwgeyBjb2xvcjogIzZiNWY1NTsgfQogICAgLm5vdGUgeyBmb250LXNpemU6IC44NzVyZW07IH0KICAgIHNlY3Rpb24gLm5vdGUsICNlcnJvciB7IG1hcmdpbi1ib3R0b206IDA7IH0KICAgICNzdGF0dXM6ZW1wdHkgeyBkaXNwbGF5OiBub25lOyB9CiAgICAjc2NlbmFyaW8tYWN0aW9ucyB7IG1hcmdpbi1ib3R0b206IDE2cHg7IH0KICAgICNjb21wYXJpc29uIHsgYmFja2dyb3VuZDogI2YzZTRkYzsgfQogICAgI2Vycm9yIHsgY29sb3I6ICNhMzI0MjQ7IH0KICAgIGFydGljbGUgeyBvdmVyZmxvdy13cmFwOiBhbnl3aGVyZTsgc2Nyb2xsLW1hcmdpbi10b3A6IDE0cHg7IH0KICAgIGRsLCB1bCB7IG1hcmdpbi1ib3R0b206IDA7IH0KICAgIGR0IHsgbWFyZ2luLXRvcDogOXB4OyB9CiAgICBkZCB7IG1hcmdpbjogMDsgZm9udC13ZWlnaHQ6IDcwMDsgZm9udC12YXJpYW50LW51bWVyaWM6IHRhYnVsYXItbnVtczsgfQogICAgLnJlcGF5bWVudCB7CiAgICAgIG1hcmdpbjogMCAwIDE0cHg7CiAgICAgIHBhZGRpbmc6IDEycHggMTRweDsKICAgICAgYm9yZGVyLXJhZGl1czogMTJweDsKICAgICAgYmFja2dyb3VuZDogI2YzZTRkYzsKICAgICAgY29sb3I6ICNhNjRmM2M7CiAgICB9CiAgICAucmVwYXltZW50IGR0IHsgbWFyZ2luOiAwOyB9CiAgICAucmVwYXltZW50IGRkIHsgZm9udC1zaXplOiBjbGFtcCgxLjU1cmVtLCA2dncsIDIuMTVyZW0pOyBsaW5lLWhlaWdodDogMS4yNTsgfQogICAgOmZvY3VzLXZpc2libGUsICNjdXJyZW50LXJlc3VsdDpmb2N1cyB7IG91dGxpbmU6IDNweCBzb2xpZCAjYTY0ZjNjOyBvdXRsaW5lLW9mZnNldDogM3B4OyB9CiAgICBhIHsgY29sb3I6ICNhNjRmM2M7IH0KICAgIEBtZWRpYSAobWluLXdpZHRoOiA2MDBweCkgewogICAgICAuZ3JpZCB7IGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDIsIG1pbm1heCgwLCAxZnIpKTsgfQogICAgfQogICAgQG1lZGlhIChtYXgtd2lkdGg6IDU5OXB4KSB7CiAgICAgIC5hY3Rpb25zIGJ1dHRvbiB7IGZsZXg6IDEgMSAxMDAlOyB9CiAgICB9CiAgCi8qIEJvbmRDbGFyaXR5IGRlc2lnbiBwcmV2aWV3ICovCjpyb290IHsgLS1hY2NlbnQ6I2E2NGYzYzsgLS1hY2NlbnQtc29mdDojZjNlNGRjOyAtLWluazojMzAyYzI5OyB9CmJvZHkgeyBiYWNrZ3JvdW5kOiNmN2YzZWQ7IGNvbG9yOnZhcigtLWluayk7IGZvbnQtZmFtaWx5OkludGVyLHVpLXNhbnMtc2VyaWYsc3lzdGVtLXVpLHNhbnMtc2VyaWY7IH0KbWFpbiB7IG1heC13aWR0aDo5NjBweDsgcGFkZGluZzoyNHB4IDIwcHggNDBweDsgfQouYnJhbmQgeyBkaXNwbGF5OmZsZXg7IGFsaWduLWl0ZW1zOmNlbnRlcjsgZ2FwOjEwcHg7IGZvbnQtd2VpZ2h0Ojc1MDsgZm9udC1zaXplOjIwcHg7IGxldHRlci1zcGFjaW5nOi0uNnB4OyBwYWRkaW5nLWJvdHRvbToyNHB4OyBib3JkZXItYm90dG9tOjFweCBzb2xpZCAjZGVkNmNjOyB9Ci5icmFuZC1tYXJrIHsgZGlzcGxheTpncmlkOyBwbGFjZS1pdGVtczpjZW50ZXI7IHdpZHRoOjM2cHg7IGhlaWdodDozNnB4OyBiYWNrZ3JvdW5kOnZhcigtLWFjY2VudCk7IGNvbG9yOndoaXRlOyBib3JkZXItcmFkaXVzOjEycHg7IGZvbnQtc2l6ZToxOXB4OyB9Ci5wcmV2aWV3LXRhZyB7IG1hcmdpbi1sZWZ0OmF1dG87IGZvbnQtc2l6ZToxMXB4OyBmb250LXdlaWdodDo2NTA7IGxldHRlci1zcGFjaW5nOi4wNWVtOyBjb2xvcjojODE0MzMxOyBiYWNrZ3JvdW5kOiNmM2U0ZGM7IHBhZGRpbmc6NXB4IDlweDsgYm9yZGVyLXJhZGl1czoyMHB4OyB9Ci5oZXJvIHsgbWFyZ2luOjMwcHggMCAyNHB4OyB9Ci5leWVicm93IHsgY29sb3I6IzgxNDMzMTsgZm9udC1zaXplOjExcHg7IGZvbnQtd2VpZ2h0Ojc1MDsgbGV0dGVyLXNwYWNpbmc6LjEzZW07IHRleHQtdHJhbnNmb3JtOnVwcGVyY2FzZTsgfQpoMSB7IGZvbnQtc2l6ZTpjbGFtcCgzMHB4LDd2dyw0NHB4KTsgbWF4LXdpZHRoOjY1MHB4OyBtYXJnaW46MTBweCAwOyBsZXR0ZXItc3BhY2luZzotMS41cHg7IH0KLmhlcm8gcCB7IGNvbG9yOiM2YjVmNTU7IG1hcmdpbjowOyBtYXgtd2lkdGg6NTAwcHg7IH0Kc2VjdGlvbixmb3JtLGFydGljbGUgeyBib3JkZXI6MXB4IHNvbGlkICNkZWQ2Y2M7IGJvcmRlci1yYWRpdXM6MjJweDsgYm94LXNoYWRvdzowIDZweCAyNHB4ICMzMDJjMjkwNDsgcGFkZGluZzoyNHB4OyB9CiNib25kLWZvcm0gaDIgeyBtYXJnaW4tYm90dG9tOjIycHg7IGZvbnQtc2l6ZToxOHB4OyB9CmxhYmVsIHsgZm9udC1zaXplOjEzcHg7IGZvbnQtd2VpZ2h0OjY1MDsgY29sb3I6IzYyNTY0YzsgfQppbnB1dCB7IGJhY2tncm91bmQ6I2ZmZmNmODsgYm9yZGVyLWNvbG9yOiNkZWQ2Y2M7IG1pbi1oZWlnaHQ6NTZweDsgcGFkZGluZzoxM3B4IDE1cHg7IGZvbnQtc2l6ZToxOHB4OyBmb250LXdlaWdodDo1NTA7IGNvbG9yOnZhcigtLWluayk7IGJvcmRlci1yYWRpdXM6MTJweDsgfQppbnB1dDpmb2N1cyB7IGJvcmRlci1jb2xvcjojYTY0ZjNjOyBvdXRsaW5lOjNweCBzb2xpZCAjZjNlNGRjOyB9Ci5ncmlkIHsgZ2FwOjIwcHg7IH0KYnV0dG9uIHsgYm9yZGVyLXJhZGl1czoxMnB4OyBiYWNrZ3JvdW5kOnZhcigtLWFjY2VudCk7IGJvcmRlci1jb2xvcjp2YXIoLS1hY2NlbnQpOyBtaW4taGVpZ2h0OjUwcHg7IH0KLnNlY29uZGFyeSB7IGNvbG9yOnZhcigtLWFjY2VudCk7IGJhY2tncm91bmQ6I2ZmZmRmYTsgYm9yZGVyLWNvbG9yOiNkZWQ2Y2M7IH0KLnByaW1lLW9wdGlvbnMgeyBiYWNrZ3JvdW5kOiNmMWVhZTI7IHBhZGRpbmc6NHB4OyBib3JkZXItcmFkaXVzOjEycHg7IGdhcDo0cHg7IG1hcmdpbi10b3A6OHB4OyB9CiNib25kLWZvcm0gLnByaW1lLW9wdGlvbnMgYnV0dG9uIHsgbWFyZ2luOjA7IG1pbi1oZWlnaHQ6NDhweDsgYm9yZGVyOjA7IGJhY2tncm91bmQ6dHJhbnNwYXJlbnQ7IGZvbnQtc2l6ZToxN3B4OyBmb250LXdlaWdodDo3MDA7IH0KI2JvbmQtZm9ybSAucHJpbWUtb3B0aW9ucyBidXR0b25bYXJpYS1wcmVzc2VkPSJ0cnVlIl0geyBiYWNrZ3JvdW5kOiNmZmZkZmE7IGNvbG9yOnZhcigtLWFjY2VudCk7IGJveC1zaGFkb3c6MCAycHggNnB4ICMzMDJjMjkxMjsgfQojYm9uZC1mb3JtIGJ1dHRvblt0eXBlPSJzdWJtaXQiXSB7IG1hcmdpbi10b3A6MjRweDsgfQoucmVwYXltZW50IHsgYmFja2dyb3VuZDojZjNlNGRjOyBjb2xvcjp2YXIoLS1hY2NlbnQpOyBwYWRkaW5nOjIycHg7IGJvcmRlci1yYWRpdXM6MTZweDsgfQoucmVwYXltZW50IGR0IHsgZm9udC1zaXplOjEzcHg7IGZvbnQtd2VpZ2h0OjU1MDsgfQoucmVwYXltZW50IGRkIHsgZm9udC1zaXplOmNsYW1wKDMycHgsOHZ3LDQycHgpOyBmb250LXdlaWdodDo3NTA7IGxldHRlci1zcGFjaW5nOi0xLjVweDsgbWFyZ2luLXRvcDo4cHg7IH0KYXJ0aWNsZSBoMiB7IG1hcmdpbi1ib3R0b206MThweDsgfQpkdCB7IGZvbnQtc2l6ZToxM3B4OyBjb2xvcjojNmI1ZjU1OyB9CmRkIHsgZm9udC1zaXplOjE3cHg7IH0KI2NvbXBhcmlzb24geyBiYWNrZ3JvdW5kOiNmM2U0ZGM7IH0KLm5vdGUsc21hbGwgeyBjb2xvcjojNmI1ZjU1OyB9CmZvb3RlciB7IGZvbnQtc2l6ZToxMnB4OyBjb2xvcjojNmI1ZjU1OyB0ZXh0LWFsaWduOmNlbnRlcjsgcGFkZGluZzoyNHB4IDAgMDsgfQpAbWVkaWEobWF4LXdpZHRoOjU5OXB4KSB7IG1haW4geyBwYWRkaW5nOjE4cHggMTZweCAzMHB4OyB9IHNlY3Rpb24sZm9ybSxhcnRpY2xlIHsgcGFkZGluZzoyMHB4OyB9IC5oZXJvIHsgbWFyZ2luOjI1cHggMDsgfSAuZ3JpZCB7IGdhcDoxOHB4OyB9IH0KCjwvc3R5bGU+CjwvaGVhZD4KPGJvZHk+CiAgPG1haW4+CiAgICA8aGVhZGVyIGNsYXNzPSJicmFuZCI+PHNwYW4gY2xhc3M9ImJyYW5kLW1hcmsiIGFyaWEtaGlkZGVuPSJ0cnVlIj7ijII8L3NwYW4+Qm9uZENsYXJpdHk8L2hlYWRlcj4KICAgIDxkaXYgY2xhc3M9Imhlcm8iPjxzcGFuIGNsYXNzPSJleWVicm93Ij5Zb3VyIGhvbWUuIFlvdXIgbnVtYmVycy48L3NwYW4+PGgxPkEgY2xlYXJlciBwaWN0dXJlIG9mPGJyPnlvdXIgaG9tZSBsb2FuLjwvaDE+PHA+RXhwbG9yZSB5b3VyIHJlcGF5bWVudHMgYW5kIHNlZSB0aGUgZGlmZmVyZW5jZSBhbiBleHRyYSBwYXltZW50IGNvdWxkIG1ha2UuPC9wPjwvZGl2PgoKICAgIDxmb3JtIGlkPSJib25kLWZvcm0iIGFyaWEtbGFiZWxsZWRieT0iZm9ybS1oZWFkaW5nIj4KICAgICAgPGgyIGlkPSJmb3JtLWhlYWRpbmciPkxldOKAmXMgd29yayBvdXQgeW91ciBib25kPC9oMj4KICAgICAgPGRpdiBjbGFzcz0iZ3JpZCI+CiAgICAgICAgPGxhYmVsPlByb3BlcnR5IHByaWNlIChSKQogICAgICAgICAgPGlucHV0IGlkPSJwcmljZSIgdHlwZT0ibnVtYmVyIiBpbnB1dG1vZGU9ImRlY2ltYWwiIG1pbj0iMC4wMSIgc3RlcD0iMC4wMSIgdmFsdWU9IjEwMDAwMDAiIHJlcXVpcmVkPgogICAgICAgIDwvbGFiZWw+CiAgICAgICAgPGxhYmVsPkRlcG9zaXQgKFIpCiAgICAgICAgICA8aW5wdXQgaWQ9ImRlcG9zaXQiIHR5cGU9Im51bWJlciIgaW5wdXRtb2RlPSJkZWNpbWFsIiBtaW49IjAiIHN0ZXA9IjAuMDEiIHZhbHVlPSIwIj4KICAgICAgICA8L2xhYmVsPgogICAgICAgIDxkaXY+CiAgICAgICAgICA8bGFiZWw+QW5udWFsIGJvbmQgaW50ZXJlc3QgcmF0ZSAoJSkKICAgICAgICAgICAgPGlucHV0IGlkPSJyYXRlIiB0eXBlPSJudW1iZXIiIGlucHV0bW9kZT0iZGVjaW1hbCIgbWluPSIwIiBtYXg9IjEwMCIgc3RlcD0iYW55IiByZXF1aXJlZD4KICAgICAgICAgIDwvbGFiZWw+CiAgICAgICAgICA8ZGl2IGNsYXNzPSJwcmltZS1vcHRpb25zIiByb2xlPSJncm91cCIgYXJpYS1sYWJlbD0iUmF0ZSByZWxhdGl2ZSB0byBwcmltZSI+CiAgICAgICAgICAgIDxidXR0b24gdHlwZT0iYnV0dG9uIiBjbGFzcz0ic2Vjb25kYXJ5IiBkYXRhLXByaW1lLW1vZGU9InByaW1lIiBhcmlhLXByZXNzZWQ9ImZhbHNlIiBkaXNhYmxlZD5QcmltZTwvYnV0dG9uPgogICAgICAgICAgICA8YnV0dG9uIHR5cGU9ImJ1dHRvbiIgY2xhc3M9InNlY29uZGFyeSIgZGF0YS1wcmltZS1tb2RlPSJwbHVzIiBhcmlhLXByZXNzZWQ9ImZhbHNlIiBkaXNhYmxlZD5QcmltZSArPC9idXR0b24+CiAgICAgICAgICAgIDxidXR0b24gdHlwZT0iYnV0dG9uIiBjbGFzcz0ic2Vjb25kYXJ5IiBkYXRhLXByaW1lLW1vZGU9Im1pbnVzIiBhcmlhLXByZXNzZWQ9ImZhbHNlIiBkaXNhYmxlZD5QcmltZSDiiJI8L2J1dHRvbj4KICAgICAgICAgIDwvZGl2PgogICAgICAgICAgPGxhYmVsIGlkPSJwcmltZS1hZGp1c3RtZW50IiBoaWRkZW4+QWRqdXN0bWVudCAocGVyY2VudGFnZSBwb2ludHMpCiAgICAgICAgICAgIDxpbnB1dCBpZD0icHJpbWUtb2Zmc2V0IiB0eXBlPSJudW1iZXIiIGlucHV0bW9kZT0iZGVjaW1hbCIgbWluPSIwIiBzdGVwPSJhbnkiIHZhbHVlPSIwLjI1IiByZXF1aXJlZCBkaXNhYmxlZD4KICAgICAgICAgIDwvbGFiZWw+CiAgICAgICAgPC9kaXY+CiAgICAgICAgPGxhYmVsPkJvbmQgdGVybSAoeWVhcnMpCiAgICAgICAgICA8aW5wdXQgaWQ9InllYXJzIiB0eXBlPSJudW1iZXIiIGlucHV0bW9kZT0ibnVtZXJpYyIgbWluPSIxIiBtYXg9IjUwIiBzdGVwPSIxIiB2YWx1ZT0iMjAiIHJlcXVpcmVkPgogICAgICAgIDwvbGFiZWw+CiAgICAgICAgPGxhYmVsPkV4dHJhIG1vbnRobHkgcGF5bWVudCAoUikKICAgICAgICAgIDxpbnB1dCBpZD0iZXh0cmEiIHR5cGU9Im51bWJlciIgaW5wdXRtb2RlPSJkZWNpbWFsIiBtaW49IjAiIHN0ZXA9IjAuMDEiIHZhbHVlPSIwIj4KICAgICAgICA8L2xhYmVsPgogICAgICA8L2Rpdj4KICAgICAgPGJ1dHRvbiB0eXBlPSJzdWJtaXQiPlNlZSBteSByZXBheW1lbnRzIOKGkjwvYnV0dG9uPgogICAgICA8cCBpZD0iZXJyb3IiIHJvbGU9ImFsZXJ0IiBoaWRkZW4+PC9wPgogICAgPC9mb3JtPgoKICAgIDxkaXYgY2xhc3M9ImdyaWQgcmVzdWx0cyIgYXJpYS1sYWJlbD0iUmVwYXltZW50IGVzdGltYXRlcyIgYXJpYS1saXZlPSJwb2xpdGUiPgogICAgICA8YXJ0aWNsZSBpZD0iY3VycmVudC1yZXN1bHQiIHRhYmluZGV4PSItMSIgaGlkZGVuPjwvYXJ0aWNsZT4KICAgICAgPGFydGljbGUgaWQ9InNhdmVkLXJlc3VsdCIgaGlkZGVuPjwvYXJ0aWNsZT4KICAgIDwvZGl2PgoKICAgIDxhcnRpY2xlIGlkPSJjb21wYXJpc29uIiBhcmlhLWxpdmU9InBvbGl0ZSIgaGlkZGVuPjwvYXJ0aWNsZT4KICAgIDxwIGNsYXNzPSJub3RlIiBpZD0icmVwYXltZW50LWRpc2NsYWltZXIiIGhpZGRlbj48c3Ryb25nPkZvciBpbmZvcm1hdGlvbmFsIHB1cnBvc2VzIG9ubHkuPC9zdHJvbmc+IFJlcGF5bWVudHMgYW5kIGludGVyZXN0IHNob3duIGFyZSBlc3RpbWF0ZXMgYmFzZWQgb24gdGhlIGluZm9ybWF0aW9uIHlvdSBlbnRlci4gWW91ciBsZW5kZXLigJlzIGFjdHVhbCByYXRlLCBmZWVzIGFuZCByZXBheW1lbnRzIG1heSBkaWZmZXIuIFRoaXMgZG9lcyBub3QgY29uc3RpdHV0ZSBmaW5hbmNpYWwgYWR2aWNlIG9yIGEgbG9hbiBvZmZlci48L3A+CiAgICA8ZGl2IGNsYXNzPSJhY3Rpb25zIiBpZD0ic2NlbmFyaW8tYWN0aW9ucyI+CiAgICAgIDxidXR0b24gaWQ9InNhdmUiIGhpZGRlbiBjbGFzcz0ic2Vjb25kYXJ5IiB0eXBlPSJidXR0b24iIGRpc2FibGVkPlNhdmUgdGhpcyBzY2VuYXJpbzwvYnV0dG9uPgogICAgICA8YnV0dG9uIGlkPSJyZW1vdmUiIGNsYXNzPSJzZWNvbmRhcnkiIHR5cGU9ImJ1dHRvbiIgaGlkZGVuPlJlbW92ZSBzYXZlZCBzY2VuYXJpbzwvYnV0dG9uPgogICAgPC9kaXY+CiAgICA8cCBpZD0ic3RhdHVzIiByb2xlPSJzdGF0dXMiPjwvcD4KCiAgICA8c2VjdGlvbiBhcmlhLWxhYmVsbGVkYnk9InJhdGVzLWhlYWRpbmciPgogICAgICA8aDIgaWQ9InJhdGVzLWhlYWRpbmciPlNvdXRoIEFmcmljYW4gYmVuY2htYXJrIHJhdGVzPC9oMj4KICAgICAgPGRpdiBjbGFzcz0iZ3JpZCIgaWQ9InJhdGVzIiBoaWRkZW4+CiAgICAgICAgPGRpdj5SZXBvIHJhdGUgPHN0cm9uZyBpZD0icmVwby12YWx1ZSI+PC9zdHJvbmc+PGJyPjxzbWFsbCBpZD0icmVwby1kYXRlIj48L3NtYWxsPjwvZGl2PgogICAgICAgIDxkaXY+UHJpbWUgbGVuZGluZyByYXRlIDxzdHJvbmcgaWQ9InByaW1lLXZhbHVlIj48L3N0cm9uZz48YnI+PHNtYWxsIGlkPSJwcmltZS1kYXRlIj48L3NtYWxsPjwvZGl2PgogICAgICA8L2Rpdj4KICAgICAgPHAgaWQ9InJhdGUtc3RhdHVzIiByb2xlPSJzdGF0dXMiPkNoZWNraW5nIHRoZSBSZXNlcnZlIEJhbmsgZmVlZOKApjwvcD4KICAgICAgPGJ1dHRvbiBpZD0icmVmcmVzaCIgdHlwZT0iYnV0dG9uIiBjbGFzcz0ic2Vjb25kYXJ5Ij5SZWZyZXNoIHJhdGVzPC9idXR0b24+CiAgICAgIDxwIGNsYXNzPSJub3RlIj4KICAgICAgICBZb3VyIGJhbmsgbWF5IHF1b3RlIGEgZGlmZmVyZW50IHJhdGUuCiAgICAgICAgPGEgaHJlZj0iaHR0cHM6Ly93d3cucmVzYmFuay5jby56YS9lbi9ob21lL3doYXQtd2UtZG8vc3RhdGlzdGljcy9rZXktc3RhdGlzdGljcy9jdXJyZW50LW1hcmtldC1yYXRlcyI+U291dGggQWZyaWNhbiBSZXNlcnZlIEJhbms8L2E+CiAgICAgIDwvcD4KICAgIDwvc2VjdGlvbj4KCiAgICA8cCBjbGFzcz0ibm90ZSI+RXN0aW1hdGVzIGFzc3VtZSBhIGNvbnN0YW50IGludGVyZXN0IHJhdGUgYW5kIG1vbnRobHkgcGF5bWVudHMuIEJhbmsgZmVlcyBhbmQgdHJhbnNmZXIgY29zdHMgYXJlIGV4Y2x1ZGVkLjwvcD4KICA8L21haW4+CgogIDxzY3JpcHQ+CiAgICBjb25zdCBieUlkID0gaWQgPT4gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpOwogICAgY29uc3QgZm9ybSA9IGJ5SWQoImJvbmQtZm9ybSIpOwogICAgY29uc3QgY3VycmVuY3kgPSBuZXcgSW50bC5OdW1iZXJGb3JtYXQoImVuLVpBIiwgeyBzdHlsZTogImN1cnJlbmN5IiwgY3VycmVuY3k6ICJaQVIiIH0pOwogICAgY29uc3QgcmF0ZUZvcm1hdCA9IG5ldyBJbnRsLk51bWJlckZvcm1hdCgiZW4tWkEiLCB7IG1pbmltdW1GcmFjdGlvbkRpZ2l0czogMiB9KTsKICAgIGNvbnN0IHN0b3JhZ2VLZXkgPSAiYm9uZC1jYWxjdWxhdG9yLXNhLXNjZW5hcmlvIjsKICAgIGNvbnN0IGZpZWxkSWRzID0gWyJwcmljZSIsICJkZXBvc2l0IiwgInJhdGUiLCAieWVhcnMiLCAiZXh0cmEiXTsKICAgIGxldCBjdXJyZW50ID0gbnVsbDsKICAgIGxldCBzYXZlZCA9IG51bGw7CiAgICBsZXQgcHJpbWVSYXRlID0gbnVsbDsKICAgIGxldCBwcmltZU1vZGUgPSAicHJpbWUiOwogICAgY29uc3QgcmF0ZUlucHV0ID0gYnlJZCgicmF0ZSIpOwogICAgY29uc3Qgb2Zmc2V0SW5wdXQgPSBieUlkKCJwcmltZS1vZmZzZXQiKTsKICAgIGNvbnN0IHByaW1lQnV0dG9ucyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoIltkYXRhLXByaW1lLW1vZGVdIik7CgogICAgZnVuY3Rpb24gdmFsaWRTY2VuYXJpbyhzY2VuYXJpbykgewogICAgICByZXR1cm4gc2NlbmFyaW8gJiYgZmllbGRJZHMuZXZlcnkoaWQgPT4gTnVtYmVyLmlzRmluaXRlKHNjZW5hcmlvW2lkXSkpICYmCiAgICAgICAgc2NlbmFyaW8ucHJpY2UgPiAwICYmIHNjZW5hcmlvLmRlcG9zaXQgPj0gMCAmJiBzY2VuYXJpby5kZXBvc2l0IDwgc2NlbmFyaW8ucHJpY2UgJiYKICAgICAgICBzY2VuYXJpby5yYXRlID49IDAgJiYgc2NlbmFyaW8ucmF0ZSA8PSAxMDAgJiYKICAgICAgICBOdW1iZXIuaXNJbnRlZ2VyKHNjZW5hcmlvLnllYXJzKSAmJiBzY2VuYXJpby55ZWFycyA+PSAxICYmIHNjZW5hcmlvLnllYXJzIDw9IDUwICYmCiAgICAgICAgc2NlbmFyaW8uZXh0cmEgPj0gMDsKICAgIH0KCiAgICB0cnkgewogICAgICBjb25zdCBzdG9yZWQgPSBKU09OLnBhcnNlKGxvY2FsU3RvcmFnZS5nZXRJdGVtKHN0b3JhZ2VLZXkpKTsKICAgICAgaWYgKHZhbGlkU2NlbmFyaW8oc3RvcmVkKSkgc2F2ZWQgPSBzdG9yZWQ7CiAgICB9IGNhdGNoIHsKICAgICAgLy8gQ2FsY3VsYXRpb25zIHN0aWxsIHdvcmsgd2hlbiBicm93c2VyIHN0b3JhZ2UgaXMgdW5hdmFpbGFibGUuCiAgICB9CgogICAgZnVuY3Rpb24gZHVyYXRpb24obW9udGhzKSB7CiAgICAgIGNvbnN0IHllYXJzID0gTWF0aC5mbG9vcihtb250aHMgLyAxMik7CiAgICAgIGNvbnN0IHJlbWFpbmluZyA9IG1vbnRocyAlIDEyOwogICAgICBjb25zdCBwYXJ0cyA9IFtdOwogICAgICBpZiAoeWVhcnMpIHBhcnRzLnB1c2goYCR7eWVhcnN9ICR7eWVhcnMgPT09IDEgPyAieWVhciIgOiAieWVhcnMifWApOwogICAgICBpZiAocmVtYWluaW5nKSBwYXJ0cy5wdXNoKGAke3JlbWFpbmluZ30gJHtyZW1haW5pbmcgPT09IDEgPyAibW9udGgiIDogIm1vbnRocyJ9YCk7CiAgICAgIHJldHVybiBwYXJ0cy5qb2luKCIgIikgfHwgIjAgbW9udGhzIjsKICAgIH0KCiAgICBmdW5jdGlvbiBjYWxjdWxhdGUoeyBwcmljZSwgZGVwb3NpdCwgcmF0ZSwgeWVhcnMsIGV4dHJhIH0pIHsKICAgICAgY29uc3QgcHJpbmNpcGFsID0gcHJpY2UgLSBkZXBvc2l0OwogICAgICBjb25zdCBtb250aGx5UmF0ZSA9IHJhdGUgLyAxMjAwOwogICAgICBjb25zdCB0ZXJtID0geWVhcnMgKiAxMjsKICAgICAgY29uc3QgaW5zdGFsbWVudCA9IG1vbnRobHlSYXRlID09PSAwCiAgICAgICAgPyBwcmluY2lwYWwgLyB0ZXJtCiAgICAgICAgOiBwcmluY2lwYWwgKiAobW9udGhseVJhdGUgLyAtTWF0aC5leHBtMSgtdGVybSAqIE1hdGgubG9nMXAobW9udGhseVJhdGUpKSk7CiAgICAgIGNvbnN0IHN0YW5kYXJkSW50ZXJlc3QgPSBNYXRoLm1heCgwLCBpbnN0YWxtZW50ICogdGVybSAtIHByaW5jaXBhbCk7CiAgICAgIGNvbnN0IHBheW1lbnQgPSBNYXRoLm1pbihpbnN0YWxtZW50ICsgZXh0cmEsIHByaW5jaXBhbCAqICgxICsgbW9udGhseVJhdGUpKTsKICAgICAgbGV0IGludGVyZXN0ID0gc3RhbmRhcmRJbnRlcmVzdDsKICAgICAgbGV0IG1vbnRocyA9IHRlcm07CgogICAgICBpZiAoZXh0cmEgPiAwKSB7CiAgICAgICAgbGV0IGJhbGFuY2UgPSBwcmluY2lwYWw7CiAgICAgICAgaW50ZXJlc3QgPSAwOwogICAgICAgIG1vbnRocyA9IDA7CiAgICAgICAgd2hpbGUgKGJhbGFuY2UgPiAwICYmIG1vbnRocyA8IHRlcm0pIHsKICAgICAgICAgIGNvbnN0IG1vbnRobHlJbnRlcmVzdCA9IGJhbGFuY2UgKiBtb250aGx5UmF0ZTsKICAgICAgICAgIGNvbnN0IGFtb3VudER1ZSA9IGJhbGFuY2UgKyBtb250aGx5SW50ZXJlc3Q7CiAgICAgICAgICBiYWxhbmNlID0gYW1vdW50RHVlIC0gTWF0aC5taW4ocGF5bWVudCwgYW1vdW50RHVlKTsKICAgICAgICAgIGludGVyZXN0ICs9IG1vbnRobHlJbnRlcmVzdDsKICAgICAgICAgIG1vbnRocyArPSAxOwogICAgICAgIH0KICAgICAgfQoKICAgICAgcmV0dXJuIHsgcHJpbmNpcGFsLCBpbnN0YWxtZW50LCBzdGFuZGFyZEludGVyZXN0LCBwYXltZW50LCBpbnRlcmVzdCwgbW9udGhzLCB0ZXJtIH07CiAgICB9CgogICAgZnVuY3Rpb24gZWxlbWVudCh0YWcsIGNvbnRlbnQpIHsKICAgICAgY29uc3Qgbm9kZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQodGFnKTsKICAgICAgbm9kZS50ZXh0Q29udGVudCA9IGNvbnRlbnQ7CiAgICAgIHJldHVybiBub2RlOwogICAgfQoKICAgIGZ1bmN0aW9uIHJlbmRlclNjZW5hcmlvKGNvbnRhaW5lciwgdGl0bGUsIHNjZW5hcmlvKSB7CiAgICAgIGNvbnRhaW5lci5oaWRkZW4gPSAhc2NlbmFyaW87CiAgICAgIGlmICghc2NlbmFyaW8pIHJldHVybjsKCiAgICAgIGNvbnN0IHJlc3VsdCA9IGNhbGN1bGF0ZShzY2VuYXJpbyk7CiAgICAgIGNvbnN0IGRldGFpbHMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCJkbCIpOwogICAgICBjb25zdCByZXBheW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCJkaXYiKTsKICAgICAgcmVwYXltZW50LmNsYXNzTmFtZSA9ICJyZXBheW1lbnQiOwogICAgICByZXBheW1lbnQuYXBwZW5kKAogICAgICAgIGVsZW1lbnQoImR0IiwgIlN0YW5kYXJkIG1vbnRobHkgaW5zdGFsbWVudCIpLAogICAgICAgIGVsZW1lbnQoImRkIiwgY3VycmVuY3kuZm9ybWF0KHJlc3VsdC5pbnN0YWxtZW50KSkKICAgICAgKTsKICAgICAgZGV0YWlscy5hcHBlbmQocmVwYXltZW50KTsKICAgICAgY29uc3Qgcm93cyA9IFsKICAgICAgICBbIlByb3BlcnR5IHByaWNlIiwgY3VycmVuY3kuZm9ybWF0KHNjZW5hcmlvLnByaWNlKV0sCiAgICAgICAgWyJEZXBvc2l0IiwgY3VycmVuY3kuZm9ybWF0KHNjZW5hcmlvLmRlcG9zaXQpXSwKICAgICAgICBbIkFubnVhbCBib25kIHJhdGUiLCBgJHtyYXRlRm9ybWF0LmZvcm1hdChzY2VuYXJpby5yYXRlKX0lYF0sCiAgICAgICAgWyJMb2FuIGFtb3VudCIsIGN1cnJlbmN5LmZvcm1hdChyZXN1bHQucHJpbmNpcGFsKV0sCiAgICAgICAgWyJNb250aGx5IHBheW1lbnQgaW5jbHVkaW5nIGV4dHJhIiwgY3VycmVuY3kuZm9ybWF0KHJlc3VsdC5wYXltZW50KV0sCiAgICAgICAgWyJJbnRlcmVzdCB3aXRob3V0IGV4dHJhIHBheW1lbnRzIiwgY3VycmVuY3kuZm9ybWF0KHJlc3VsdC5zdGFuZGFyZEludGVyZXN0KV0sCiAgICAgICAgWyJJbnRlcmVzdCBpbmNsdWRpbmcgZXh0cmEgcGF5bWVudHMiLCBjdXJyZW5jeS5mb3JtYXQocmVzdWx0LmludGVyZXN0KV0sCiAgICAgICAgWyJJbnRlcmVzdCBzYXZlZCIsIGN1cnJlbmN5LmZvcm1hdChNYXRoLm1heCgwLCByZXN1bHQuc3RhbmRhcmRJbnRlcmVzdCAtIHJlc3VsdC5pbnRlcmVzdCkpXSwKICAgICAgICBbIkVzdGltYXRlZCBwYXlvZmYgdGltZSIsIGR1cmF0aW9uKHJlc3VsdC5tb250aHMpXSwKICAgICAgICBbIlRpbWUgc2F2ZWQiLCBkdXJhdGlvbihyZXN1bHQudGVybSAtIHJlc3VsdC5tb250aHMpXQogICAgICBdOwoKICAgICAgZm9yIChjb25zdCBbbGFiZWwsIHZhbHVlXSBvZiByb3dzKSB7CiAgICAgICAgZGV0YWlscy5hcHBlbmQoZWxlbWVudCgiZHQiLCBsYWJlbCksIGVsZW1lbnQoImRkIiwgdmFsdWUpKTsKICAgICAgfQogICAgICBjb250YWluZXIucmVwbGFjZUNoaWxkcmVuKGVsZW1lbnQoImgyIiwgdGl0bGUpLCBkZXRhaWxzKTsKICAgIH0KCiAgICBmdW5jdGlvbiBtb25leURpZmZlcmVuY2UoY3VycmVudEFtb3VudCwgc2F2ZWRBbW91bnQsIGxhYmVsKSB7CiAgICAgIGNvbnN0IGNlbnRzID0gTWF0aC5yb3VuZChjdXJyZW50QW1vdW50ICogMTAwKSAtIE1hdGgucm91bmQoc2F2ZWRBbW91bnQgKiAxMDApOwogICAgICBpZiAoIWNlbnRzKSByZXR1cm4gYFNhbWUgJHtsYWJlbH1gOwogICAgICByZXR1cm4gYCR7Y3VycmVuY3kuZm9ybWF0KE1hdGguYWJzKGNlbnRzKSAvIDEwMCl9ICR7Y2VudHMgPCAwID8gImxlc3MiIDogIm1vcmUifSBpbiAke2xhYmVsfWA7CiAgICB9CgogICAgZnVuY3Rpb24gcmVuZGVyUmVzdWx0cygpIHsKICAgICAgcmVuZGVyU2NlbmFyaW8oYnlJZCgiY3VycmVudC1yZXN1bHQiKSwgIkN1cnJlbnQgc2NlbmFyaW8iLCBjdXJyZW50KTsKICAgICAgcmVuZGVyU2NlbmFyaW8oYnlJZCgic2F2ZWQtcmVzdWx0IiksICJTYXZlZCBzY2VuYXJpbyIsIHNhdmVkKTsKICAgICAgYnlJZCgicmVwYXltZW50LWRpc2NsYWltZXIiKS5oaWRkZW4gPSAhY3VycmVudCAmJiAhc2F2ZWQ7CiAgICAgIGJ5SWQoInNhdmUiKS5oaWRkZW4gPSAhY3VycmVudDsKICAgICAgYnlJZCgic2F2ZSIpLmRpc2FibGVkID0gIWN1cnJlbnQ7CiAgICAgIGJ5SWQoInNjZW5hcmlvLWFjdGlvbnMiKS5oaWRkZW4gPSAhY3VycmVudCAmJiAhc2F2ZWQ7CiAgICAgIGJ5SWQoInNhdmUiKS50ZXh0Q29udGVudCA9IHNhdmVkID8gIlJlcGxhY2Ugc2F2ZWQgc2NlbmFyaW8iIDogIlNhdmUgdGhpcyBzY2VuYXJpbyI7CiAgICAgIGJ5SWQoInJlbW92ZSIpLmhpZGRlbiA9ICFzYXZlZDsKCiAgICAgIGNvbnN0IGNvbXBhcmlzb24gPSBieUlkKCJjb21wYXJpc29uIik7CiAgICAgIGNvbXBhcmlzb24uaGlkZGVuID0gIWN1cnJlbnQgfHwgIXNhdmVkOwogICAgICBpZiAoY29tcGFyaXNvbi5oaWRkZW4pIHJldHVybjsKCiAgICAgIGNvbnN0IGZpcnN0ID0gY2FsY3VsYXRlKGN1cnJlbnQpOwogICAgICBjb25zdCBzZWNvbmQgPSBjYWxjdWxhdGUoc2F2ZWQpOwogICAgICBjb25zdCBtb250aHMgPSBmaXJzdC5tb250aHMgLSBzZWNvbmQubW9udGhzOwogICAgICBjb25zdCBsaW5lcyA9IFsKICAgICAgICBtb25leURpZmZlcmVuY2UoZmlyc3QucGF5bWVudCwgc2Vjb25kLnBheW1lbnQsICJtb250aGx5IHBheW1lbnQiKSwKICAgICAgICBtb25leURpZmZlcmVuY2UoZmlyc3QuaW50ZXJlc3QsIHNlY29uZC5pbnRlcmVzdCwgInRvdGFsIGludGVyZXN0IiksCiAgICAgICAgbW9udGhzID09PSAwID8gIlNhbWUgcGF5b2ZmIHRpbWUiIDoKICAgICAgICAgIGBCb25kIHBhaWQgb2ZmICR7ZHVyYXRpb24oTWF0aC5hYnMobW9udGhzKSl9ICR7bW9udGhzIDwgMCA/ICJlYXJsaWVyIiA6ICJsYXRlciJ9YAogICAgICBdOwogICAgICBjb25zdCBsaXN0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgidWwiKTsKICAgICAgbGlzdC5hcHBlbmQoLi4ubGluZXMubWFwKGxpbmUgPT4gZWxlbWVudCgibGkiLCBsaW5lKSkpOwogICAgICBjb21wYXJpc29uLnJlcGxhY2VDaGlsZHJlbihlbGVtZW50KCJoMiIsICJEaWZmZXJlbmNlIGZyb20gc2F2ZWQgc2NlbmFyaW8iKSwgbGlzdCk7CiAgICB9CgogICAgZm9ybS5hZGRFdmVudExpc3RlbmVyKCJpbnB1dCIsICgpID0+IHsKICAgICAgY3VycmVudCA9IG51bGw7CiAgICAgIGJ5SWQoImVycm9yIikuaGlkZGVuID0gdHJ1ZTsKICAgICAgYnlJZCgic3RhdHVzIikudGV4dENvbnRlbnQgPSAiIjsKICAgICAgcmVuZGVyUmVzdWx0cygpOwogICAgfSk7CgogICAgZm9ybS5hZGRFdmVudExpc3RlbmVyKCJzdWJtaXQiLCBldmVudCA9PiB7CiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7CiAgICAgIGNvbnN0IHNjZW5hcmlvID0gT2JqZWN0LmZyb21FbnRyaWVzKGZpZWxkSWRzLm1hcChpZCA9PiBbaWQsIE51bWJlcihieUlkKGlkKS52YWx1ZSldKSk7CiAgICAgIGlmICghdmFsaWRTY2VuYXJpbyhzY2VuYXJpbykpIHsKICAgICAgICBieUlkKCJlcnJvciIpLnRleHRDb250ZW50ID0gIkNoZWNrIHRoZSBpbnB1dHMuIFRoZSBkZXBvc2l0IG11c3QgYmUgc21hbGxlciB0aGFuIHRoZSBwcm9wZXJ0eSBwcmljZS4iOwogICAgICAgIGJ5SWQoImVycm9yIikuaGlkZGVuID0gZmFsc2U7CiAgICAgICAgcmV0dXJuOwogICAgICB9CiAgICAgIGJ5SWQoImVycm9yIikuaGlkZGVuID0gdHJ1ZTsKICAgICAgY3VycmVudCA9IHNjZW5hcmlvOwogICAgICByZW5kZXJSZXN1bHRzKCk7CiAgICAgIGJ5SWQoImN1cnJlbnQtcmVzdWx0IikuZm9jdXMoKTsKICAgIH0pOwoKICAgIGJ5SWQoInNhdmUiKS5hZGRFdmVudExpc3RlbmVyKCJjbGljayIsICgpID0+IHsKICAgICAgaWYgKCFjdXJyZW50KSByZXR1cm47CiAgICAgIHNhdmVkID0gY3VycmVudDsKICAgICAgdHJ5IHsKICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShzdG9yYWdlS2V5LCBKU09OLnN0cmluZ2lmeShzYXZlZCkpOwogICAgICAgIGJ5SWQoInN0YXR1cyIpLnRleHRDb250ZW50ID0gIlNjZW5hcmlvIHNhdmVkIG9uIHRoaXMgZGV2aWNlLiI7CiAgICAgIH0gY2F0Y2ggewogICAgICAgIGJ5SWQoInN0YXR1cyIpLnRleHRDb250ZW50ID0gIlNjZW5hcmlvIHNhdmVkIGZvciB0aGlzIHNlc3Npb24gb25seS4iOwogICAgICB9CiAgICAgIHJlbmRlclJlc3VsdHMoKTsKICAgIH0pOwoKICAgIGJ5SWQoInJlbW92ZSIpLmFkZEV2ZW50TGlzdGVuZXIoImNsaWNrIiwgKCkgPT4gewogICAgICBzYXZlZCA9IG51bGw7CiAgICAgIHRyeSB7CiAgICAgICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oc3RvcmFnZUtleSk7CiAgICAgICAgYnlJZCgic3RhdHVzIikudGV4dENvbnRlbnQgPSAiU2F2ZWQgc2NlbmFyaW8gcmVtb3ZlZC4iOwogICAgICB9IGNhdGNoIHsKICAgICAgICBieUlkKCJzdGF0dXMiKS50ZXh0Q29udGVudCA9ICJTY2VuYXJpbyByZW1vdmVkIGZvciB0aGlzIHNlc3Npb24gb25seS4iOwogICAgICB9CiAgICAgIHJlbmRlclJlc3VsdHMoKTsKICAgIH0pOwoKICAgIGZ1bmN0aW9uIHVwZGF0ZVByaW1lU2VsZWN0aW9uKCkgewogICAgICBjb25zdCB1c2VzT2Zmc2V0ID0gcHJpbWVNb2RlID09PSAicGx1cyIgfHwgcHJpbWVNb2RlID09PSAibWludXMiOwogICAgICBieUlkKCJwcmltZS1hZGp1c3RtZW50IikuaGlkZGVuID0gIXVzZXNPZmZzZXQ7CiAgICAgIG9mZnNldElucHV0LmRpc2FibGVkID0gIXVzZXNPZmZzZXQ7CiAgICAgIGZvciAoY29uc3QgYnV0dG9uIG9mIHByaW1lQnV0dG9ucykgewogICAgICAgIGJ1dHRvbi5zZXRBdHRyaWJ1dGUoImFyaWEtcHJlc3NlZCIsIFN0cmluZyhwcmltZVJhdGUgIT09IG51bGwgJiYgYnV0dG9uLmRhdGFzZXQucHJpbWVNb2RlID09PSBwcmltZU1vZGUpKTsKICAgICAgfQoKICAgICAgaWYgKHByaW1lTW9kZSA9PT0gIm1hbnVhbCIgfHwgcHJpbWVSYXRlID09PSBudWxsKSByZXR1cm47CgogICAgICBjb25zdCBhZGp1c3RtZW50ID0gdXNlc09mZnNldCA/IE51bWJlcihvZmZzZXRJbnB1dC52YWx1ZSkgOiAwOwogICAgICBjb25zdCBkaXJlY3Rpb24gPSBwcmltZU1vZGUgPT09ICJtaW51cyIgPyAtMSA6IDE7CiAgICAgIGNvbnN0IHJhdGUgPSBOdW1iZXIoKHByaW1lUmF0ZSArIGRpcmVjdGlvbiAqIGFkanVzdG1lbnQpLnRvRml4ZWQoMTApKTsKICAgICAgb2Zmc2V0SW5wdXQuc2V0Q3VzdG9tVmFsaWRpdHkoIiIpOwogICAgICBjb25zdCB2YWxpZCA9ICghdXNlc09mZnNldCB8fCBvZmZzZXRJbnB1dC52YWxpZGl0eS52YWxpZCkgJiYgcmF0ZSA+PSAwICYmIHJhdGUgPD0gMTAwOwogICAgICBpZiAodXNlc09mZnNldCAmJiAocmF0ZSA8IDAgfHwgcmF0ZSA+IDEwMCkpIHsKICAgICAgICBvZmZzZXRJbnB1dC5zZXRDdXN0b21WYWxpZGl0eSgiQ2hvb3NlIGFuIGFkanVzdG1lbnQgdGhhdCBrZWVwcyB0aGUgYW5udWFsIHJhdGUgYmV0d2VlbiAwJSBhbmQgMTAwJS4iKTsKICAgICAgfQogICAgICByYXRlSW5wdXQudmFsdWUgPSB2YWxpZCA/IHJhdGUgOiAiIjsKICAgIH0KCiAgICBhc3luYyBmdW5jdGlvbiByZWZyZXNoUmF0ZXMoKSB7CiAgICAgIGJ5SWQoInJlZnJlc2giKS5kaXNhYmxlZCA9IHRydWU7CiAgICAgIGZvciAoY29uc3QgYnV0dG9uIG9mIHByaW1lQnV0dG9ucykgYnV0dG9uLmRpc2FibGVkID0gdHJ1ZTsKICAgICAgYnlJZCgicmF0ZS1zdGF0dXMiKS50ZXh0Q29udGVudCA9ICJDaGVja2luZyB0aGUgUmVzZXJ2ZSBCYW5rIGZlZWTigKYiOwoKICAgICAgdHJ5IHsKICAgICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGZldGNoKCIvYXBpL3JhdGVzIiwgeyBjYWNoZTogIm5vLXN0b3JlIiB9KTsKICAgICAgICBpZiAoIXJlc3BvbnNlLm9rKSB0aHJvdyBuZXcgRXJyb3IoIlJhdGUgZmVlZCB1bmF2YWlsYWJsZSIpOwogICAgICAgIGNvbnN0IHsgcmVwbywgcHJpbWUgfSA9IGF3YWl0IHJlc3BvbnNlLmpzb24oKTsKCiAgICAgICAgZm9yIChjb25zdCBbaWQsIGVudHJ5XSBvZiBbWyJyZXBvIiwgcmVwb10sIFsicHJpbWUiLCBwcmltZV1dKSB7CiAgICAgICAgICBieUlkKGAke2lkfS12YWx1ZWApLnRleHRDb250ZW50ID0gYCR7cmF0ZUZvcm1hdC5mb3JtYXQoZW50cnkudmFsdWUpfSVgOwogICAgICAgICAgYnlJZChgJHtpZH0tZGF0ZWApLnRleHRDb250ZW50ID0gYFNBUkIgb2JzZXJ2YXRpb246ICR7ZW50cnkuZGF0ZX1gOwogICAgICAgIH0KCiAgICAgICAgaWYgKCFOdW1iZXIuaXNGaW5pdGUocHJpbWUudmFsdWUpIHx8IHByaW1lLnZhbHVlIDwgMCB8fCBwcmltZS52YWx1ZSA+IDEwMCkgewogICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCJJbnZhbGlkIHByaW1lIHJhdGUiKTsKICAgICAgICB9CiAgICAgICAgcHJpbWVSYXRlID0gcHJpbWUudmFsdWU7CiAgICAgICAgY29uc3QgcHJldmlvdXNSYXRlID0gcmF0ZUlucHV0LnZhbHVlOwogICAgICAgIHVwZGF0ZVByaW1lU2VsZWN0aW9uKCk7CiAgICAgICAgaWYgKHJhdGVJbnB1dC52YWx1ZSAhPT0gcHJldmlvdXNSYXRlKSBmb3JtLmRpc3BhdGNoRXZlbnQobmV3IEV2ZW50KCJpbnB1dCIpKTsKICAgICAgICBieUlkKCJyYXRlcyIpLmhpZGRlbiA9IGZhbHNlOwogICAgICAgIGJ5SWQoInJhdGUtc3RhdHVzIikudGV4dENvbnRlbnQgPQogICAgICAgICAgYEZlZWQgY2hlY2tlZCAke25ldyBEYXRlKCkudG9Mb2NhbGVTdHJpbmcoImVuLVpBIiwgeyB0aW1lWm9uZTogIkFmcmljYS9Kb2hhbm5lc2J1cmciIH0pfSAoU0FTVCkuYDsKICAgICAgfSBjYXRjaCB7CiAgICAgICAgYnlJZCgicmF0ZS1zdGF0dXMiKS50ZXh0Q29udGVudCA9IHByaW1lUmF0ZSA9PT0gbnVsbAogICAgICAgICAgPyAiQ291bGQgbm90IGZldGNoIHJhdGVzLiBFbnRlciB5b3VyIGJhbmvigJlzIHF1b3RlZCByYXRlIG9yIHRyeSByZWZyZXNoaW5nLiIKICAgICAgICAgIDogIlJlZnJlc2ggZmFpbGVkLiBUaGUgcHJldmlvdXNseSBmZXRjaGVkIHJhdGVzIGFyZSBzaG93bi4gQ2hlY2sgdGhlIG9ic2VydmF0aW9uIGRhdGVzIGJlZm9yZSB1c2luZyB0aGVtLiI7CiAgICAgIH0gZmluYWxseSB7CiAgICAgICAgYnlJZCgicmVmcmVzaCIpLmRpc2FibGVkID0gZmFsc2U7CiAgICAgICAgZm9yIChjb25zdCBidXR0b24gb2YgcHJpbWVCdXR0b25zKSBidXR0b24uZGlzYWJsZWQgPSBwcmltZVJhdGUgPT09IG51bGw7CiAgICAgIH0KICAgIH0KCiAgICBieUlkKCJyZWZyZXNoIikuYWRkRXZlbnRMaXN0ZW5lcigiY2xpY2siLCByZWZyZXNoUmF0ZXMpOwogICAgcmF0ZUlucHV0LmFkZEV2ZW50TGlzdGVuZXIoImlucHV0IiwgKCkgPT4gewogICAgICBwcmltZU1vZGUgPSAibWFudWFsIjsKICAgICAgdXBkYXRlUHJpbWVTZWxlY3Rpb24oKTsKICAgIH0pOwogICAgb2Zmc2V0SW5wdXQuYWRkRXZlbnRMaXN0ZW5lcigiaW5wdXQiLCB1cGRhdGVQcmltZVNlbGVjdGlvbik7CiAgICBmb3IgKGNvbnN0IGJ1dHRvbiBvZiBwcmltZUJ1dHRvbnMpIHsKICAgICAgYnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoImNsaWNrIiwgKCkgPT4gewogICAgICAgIHByaW1lTW9kZSA9IGJ1dHRvbi5kYXRhc2V0LnByaW1lTW9kZTsKICAgICAgICB1cGRhdGVQcmltZVNlbGVjdGlvbigpOwogICAgICAgIGZvcm0uZGlzcGF0Y2hFdmVudChuZXcgRXZlbnQoImlucHV0IikpOwogICAgICAgIGlmICghb2Zmc2V0SW5wdXQuZGlzYWJsZWQpIG9mZnNldElucHV0LmZvY3VzKCk7CiAgICAgIH0pOwogICAgfQoKICAgIHJlbmRlclJlc3VsdHMoKTsKICAgIHJlZnJlc2hSYXRlcygpOwogIDwvc2NyaXB0Pgo8L2JvZHk+CjwvaHRtbD4="), (c) => c.charCodeAt(0)));

// index.js
function addAmortisation(page) {
  return page.replace(
    "    function renderResults() {",
    `    function renderAmortisation() {
      byId("amortisation-schedule")?.remove();
      if (!current) return;

      const { principal, payment, months } = calculate(current);
      const monthlyRate = current.rate / 1200;
      const panel = document.createElement("section");
      panel.id = "amortisation-schedule";
      panel.innerHTML = \`
        <details>
          <summary>View amortisation schedule</summary>
          <p class="note">Includes your extra monthly payment. Assumes a constant interest rate and excludes fees.</p>
          <div role="region" aria-label="Amortisation schedule" tabindex="0"
               style="overflow:auto;max-height:24rem">
            <table style="width:100%;white-space:nowrap;text-align:right">
              <thead style="position:sticky;top:0;z-index:1;background:#fffdfa"><tr>
                <th scope="col">Month</th>
                <th scope="col">Payment</th>
                <th scope="col">Principal</th>
                <th scope="col">Interest</th>
                <th scope="col">Balance</th>
              </tr></thead>
              <tbody></tbody>
            </table>
          </div>
        </details>\`;

      const body = panel.querySelector("tbody");
      let balance = principal;
      for (let month = 1; month <= months; month++) {
        const interest = balance * monthlyRate;
        const amountDue = balance + interest;
        const instalment = month === months ? amountDue : Math.min(payment, amountDue);
        const principalPaid = instalment - interest;
        balance = amountDue - instalment;

        const row = body.insertRow();
        row.append(element("th", String(month)));
        row.firstElementChild.scope = "row";
        for (const amount of [instalment, principalPaid, interest, balance]) {
          row.insertCell().textContent = currency.format(amount);
        }
      }

      byId("current-result").parentElement.after(panel);
    }

    function renderResults() {
      renderAmortisation();`
  );
}
__name(addAmortisation, "addAmortisation");
var paidCalculator = addAmortisation(calculator).replace(/<\/main>/i, `
  <button id="calculator-signout" type="button" class="secondary" disabled>Sign out</button>
  <p id="signout-status" role="status"></p>
  <footer style="text-align:center;margin:1.5rem 0;color:#5d5265">
  <div>Built by howard testlabs</div>
  <a href="mailto:howard.testlabs@proton.me">howard.testlabs@proton.me</a>
</footer>
  <script type="module" src="/calculator-signout.js"><\/script>
</main>`);
var origin2 = "https://bond-calculator-sa-paid.pages.dev";
var firebaseKey3 = "AIzaSyBvty0zxAUekqgSBOWGYsK426met1isiAo";
var encoder2 = new TextEncoder();
var headers3 = {
  "Cache-Control": "private, no-store",
  "Content-Type": "text/html; charset=utf-8",
  "Referrer-Policy": "same-origin",
  "X-Robots-Tag": "noindex"
};
var clearOldCookie = "__Host-bond-access=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0";
function accessError(message, status) {
  return new Response(`<!doctype html><html lang="en-ZA"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Calculator access | Bond Calculator SA</title>
<main><h1>Calculator access</h1><p>${message}</p><a href="/account">Return to your account</a></main></html>`, {
    status,
    headers: headers3
  });
}
__name(accessError, "accessError");
function onRequestGet2() {
  return new Response(null, {
    status: 303,
    headers: { ...headers3, Location: "/account", "Set-Cookie": clearOldCookie }
  });
}
__name(onRequestGet2, "onRequestGet");
async function verifiedAccount(idToken) {
  const response = await fetch(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + firebaseKey3,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
      signal: AbortSignal.timeout(8e3)
    }
  );
  if (response.status === 400 || response.status === 401 || response.status === 403) return null;
  if (!response.ok) throw new Error("Firebase lookup failed");
  const user = (await response.json()).users?.[0];
  return user?.emailVerified && !user.disabled && user.localId ? user.localId : null;
}
__name(verifiedAccount, "verifiedAccount");
async function onRequestPost3({ request, env: env2 }) {
  if (new URL(request.url).origin !== origin2 || request.headers.get("Origin") !== origin2) {
    return accessError("Open the paid calculator account page to continue.", 403);
  }
  const data = await request.formData().catch(() => null);
  const idToken = data?.get("idToken");
  const code = String(data?.get("code") ?? "").trim().toLowerCase();
  if (typeof idToken !== "string" || !idToken || idToken.length > 8192) {
    return accessError("Sign in with your verified buyer account to open the calculator.", 401);
  }
  if (!/^[a-f0-9]{64}$/.test(code)) {
    return accessError("Check your access code and try again.", 400);
  }
  try {
    const uid = await verifiedAccount(idToken);
    if (!uid) return accessError("Sign in with your verified buyer account to continue.", 401);
    const digest = await crypto.subtle.digest("SHA-256", encoder2.encode(code));
    const hash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    const db = env2.BUYER_ACCESS;
    const owner = await db.prepare(`
      SELECT checkout.reference, checkout.buyer_id
      FROM buyer_access AS access
      JOIN test_checkout AS checkout ON checkout.reference = access.payment_reference
      WHERE access.code_hash = ? AND checkout.paid_at IS NOT NULL
    `).bind(hash).first();
    if (owner?.buyer_id === uid) {
      return new Response(paidCalculator, { headers: { ...headers3, "Set-Cookie": clearOldCookie } });
    }
    if (owner) {
      await db.prepare(`
        INSERT INTO access_owner_mismatches (payment_reference, attempted_uid)
        VALUES (?, ?)
        ON CONFLICT(payment_reference, attempted_uid) DO UPDATE SET
          attempts = attempts + 1, last_attempt_at = CURRENT_TIMESTAMP
      `).bind(owner.reference, uid).run();
    }
    return accessError("This code could not be used with the signed-in account.", 403);
  } catch {
    return accessError("Access is temporarily unavailable. Please try again.", 503);
  }
}
__name(onRequestPost3, "onRequestPost");

// ../.wrangler/tmp/pages-Cj7GC5/functionsRoutes-0.2520557154316445.mjs
var routes = [
  {
    routePath: "/api/admin-payments",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost]
  },
  {
    routePath: "/api/rates",
    mountPath: "/api",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet]
  },
  {
    routePath: "/api/test-checkout",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost2]
  },
  {
    routePath: "/",
    mountPath: "/",
    method: "GET",
    middlewares: [],
    modules: [onRequestGet2]
  },
  {
    routePath: "/",
    mountPath: "/",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost3]
  }
];

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/path-to-regexp/dist.es2015/index.js
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count3 = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count3--;
          if (count3 === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count3++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count3)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");

// C:/Users/nigel/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/pages-template-worker.ts
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function getOriginalPathPrefix(requestPath, normalizedPrefix) {
  let end = 0;
  for (let index = 0; index < normalizedPrefix.length; index++) {
    end++;
    if (normalizedPrefix[index] === "/") {
      while (requestPath[end] === "/") {
        end++;
      }
    }
  }
  return requestPath.slice(0, end);
}
__name(getOriginalPathPrefix, "getOriginalPathPrefix");
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  const normalizedRequestPath = requestPath.replace(/\/+/g, "/");
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath) || routeMatcher(normalizedRequestPath);
    const originalMountMatch = mountMatcher(requestPath);
    const mountMatchResult = originalMountMatch || mountMatcher(normalizedRequestPath);
    if (matchResult && mountMatchResult) {
      const path = originalMountMatch ? originalMountMatch.path : getOriginalPathPrefix(requestPath, mountMatchResult.path);
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env2, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context2 = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env: env2,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context2);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error3) {
      if (isFailOpen) {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error3;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
export {
  pages_template_worker_default as default
};
