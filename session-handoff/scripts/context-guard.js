#!/usr/bin/env node
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

const STATE_DIR =
  process.env.CONTEXT_GUARD_STATE_DIR || path.join(os.homedir(), '.cursor', 'hooks', 'state', 'context-guard');
const MODELS_FILE = path.join(STATE_DIR, 'models.json');

// Calibrated on real Context Usage readings (281.8K at 276.7KB, 232.1K at ~220KB transcript):
// total ≈ fixed prefix (system, tools, rules, skills, MCP) + 0.9 token per transcript byte.
// The transcript omits tool results, but they grow in step with it, so the ratio absorbs them.
const TOKENS_PER_TRANSCRIPT_BYTE = 0.9;
const BASELINE_TOKENS = 34000;
// "default" is what hooks receive for Auto, whose Context Usage panel shows a 300K window.
const KNOWN_WINDOWS = { default: 300000 };
// Unknown models: smaller than the 300K seen in practice, so reminders err early rather than late.
const DEFAULT_WINDOW = 256000;
// Below this many transcript bytes a compaction reading is too noisy to recalibrate the ratio.
const MIN_CALIBRATION_BYTES = 50000;
const LOW = 50;
const HIGH = 70;

function lowMessage(pct) {
  return `[上下文提醒] 本对话上下文估计约 ${pct}%（50%–70% 区间）。本轮任务做完时，按 session-handoff 写交接文件，并在回复末尾给出收工块：已完成 / 未完成 / 验收各一行，空一行后交接文件和本轮要打开的 md 各一行绝对路径。`;
}

function highMessage(pct) {
  return `[上下文提醒] 本对话上下文估计约 ${pct}%，已超过 70%。按 session-handoff 必须写交接（任务未完成也写）。回复第一行写「上下文已超过 70%，请新开窗口。」，再给收工块：已完成 / 未完成 / 验收各一行，空一行后交接文件和本轮要打开的 md 各一行绝对路径。`;
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data), 'utf8');
}

function parseContextParam(value) {
  const m = /^(\d+(?:\.\d+)?)\s*([km])?$/i.exec(String(value || '').trim());
  if (!m) return 0;
  const n = parseFloat(m[1]);
  const unit = (m[2] || '').toLowerCase();
  return Math.round(unit === 'm' ? n * 1e6 : unit === 'k' ? n * 1e3 : n);
}

function modelKey(input) {
  return input.model_id || input.model || '';
}

function readCalibration() {
  const raw = readJson(MODELS_FILE, {});
  // Older installs stored a flat { model: windowSize } map.
  if (!raw.windows && !raw.ratios) return { windows: raw, ratios: {}, params: {}, history: [] };
  return { windows: {}, ratios: {}, params: {}, history: [], ...raw };
}

function windowSize(input, calib) {
  const param = (input.model_params || []).find((p) => p && p.id === 'context');
  const fromParam = param ? parseContextParam(param.value) : 0;
  if (fromParam > 0) return fromParam;
  const key = modelKey(input);
  if (key && calib.windows[key] > 0) return calib.windows[key];
  if (key && KNOWN_WINDOWS[key]) return KNOWN_WINDOWS[key];
  return DEFAULT_WINDOW;
}

function tokensPerByte(input, calib) {
  const learned = calib.ratios[modelKey(input)];
  return learned > 0 ? learned : TOKENS_PER_TRANSCRIPT_BYTE;
}

function recordParams(input, calib) {
  const key = modelKey(input);
  if (!key || !Array.isArray(input.model_params)) return false;
  const params = input.model_params.map((p) => ({ id: p.id, value: p.value }));
  if (JSON.stringify(calib.params[key]) === JSON.stringify(params)) return false;
  calib.params[key] = params;
  return true;
}

// Compaction is the only moment Cursor reports real usage; solve the per-byte ratio from it.
// Only the first compaction is used, because afterwards the carried summary size is a guess.
function calibrate(input, state, calib) {
  const key = modelKey(input);
  const window = input.context_window_size || 0;
  if (key && window > 0) calib.windows[key] = window;

  const tokens =
    input.context_tokens || (window ? Math.round((input.context_usage_percent || 0) * window / 100) : 0);
  const bytes = transcriptBytes(input);
  if (!key || state.transcriptOffset || !tokens || bytes < MIN_CALIBRATION_BYTES) return;

  const measured = Math.min(3, Math.max(0.3, (tokens - BASELINE_TOKENS) / bytes));
  const previous = calib.ratios[key];
  calib.ratios[key] = Number((previous > 0 ? (previous + measured) / 2 : measured).toFixed(3));
  calib.history = [
    ...(calib.history || []),
    { at: new Date().toISOString(), model: key, tokens, window, bytes, measured: Number(measured.toFixed(3)) },
  ].slice(-20);
}

function transcriptBytes(input) {
  try {
    return input.transcript_path ? fs.statSync(input.transcript_path).size : 0;
  } catch {
    return 0;
  }
}

function estimatePercent(input, state, calib) {
  const fresh = Math.max(0, transcriptBytes(input) - (state.transcriptOffset || 0));
  const tokens = BASELINE_TOKENS + (state.carryTokens || 0) + fresh * tokensPerByte(input, calib);
  return Math.min(100, Math.round((tokens / windowSize(input, calib)) * 100));
}

function handle(input) {
  const id = input.conversation_id;
  if (!id) return {};

  const stateFile = path.join(STATE_DIR, `${String(id).replace(/[^\w.-]/g, '_')}.json`);
  const state = readJson(stateFile, {});
  const calib = readCalibration();
  const event = input.hook_event_name;
  let out = {};
  let calibChanged = recordParams(input, calib);

  state.model = modelKey(input) || state.model;
  state.lastPercent = estimatePercent(input, state, calib);

  if (event === 'postToolUse') {
    const pct = state.lastPercent;
    if (pct >= HIGH && !state.injectedHigh) {
      state.injectedHigh = true;
      state.injectedLow = true;
      out = { additional_context: highMessage(pct) };
    } else if (pct >= LOW && pct < HIGH && !state.injectedLow) {
      state.injectedLow = true;
      out = { additional_context: lowMessage(pct) };
    }
  } else if (event === 'afterAgentResponse') {
    const text = String(input.text || '');
    const pct = state.lastPercent;
    if (pct >= LOW && /^\s*已完成[：:]/m.test(text) && /^\s*验收[：:]/m.test(text)) state.blockGiven = true;
    const firstLine = text.trim().split(/\r?\n/)[0] || '';
    if (/^上下文已超过 ?70%，请新开窗口/.test(firstLine)) state.newWindowGiven = true;
  } else if (event === 'stop') {
    if (input.status === 'completed') {
      const pct = state.lastPercent;
      if (pct >= HIGH && !state.newWindowGiven && !state.followupHigh) {
        state.followupHigh = true;
        out = { followup_message: highMessage(pct) };
      } else if (pct >= LOW && pct < HIGH && !state.blockGiven && !state.followupLow) {
        state.followupLow = true;
        out = { followup_message: lowMessage(pct) };
      }
    }
  } else if (event === 'preCompact') {
    calibrate(input, state, calib);
    calibChanged = true;
    const pct = Math.round(input.context_usage_percent || 0);
    const window = input.context_window_size || windowSize(input, calib);
    Object.assign(state, {
      transcriptOffset: transcriptBytes(input),
      carryTokens: Math.round(window * 0.15),
      injectedLow: false,
      injectedHigh: false,
      followupLow: false,
      followupHigh: false,
      blockGiven: false,
      newWindowGiven: false,
    });
    out = { user_message: `上下文已达 ${pct}%，即将自动压缩。请按交接新开窗口。` };
  }

  if (calibChanged) writeJson(MODELS_FILE, calib);
  writeJson(stateFile, state);
  return out;
}

function main() {
  let out = {};
  try {
    const raw = fs.readFileSync(0, 'utf8').replace(/^\uFEFF/, '');
    out = handle(raw.trim() ? JSON.parse(raw) : {});
  } catch {
    out = {};
  }
  process.stdout.write(JSON.stringify(out));
}

main();
