#!/usr/bin/env node
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');

const STATE_DIR = path.join(os.homedir(), '.cursor', 'hooks', 'state', 'context-guard');
const MODELS_FILE = path.join(STATE_DIR, 'models.json');

// Transcript holds messages and tool calls but not tool results or the system/rules/tools prefix,
// so the estimate adds tool output bytes from postToolUse plus a fixed baseline.
const BYTES_PER_TOKEN = 3.2;
const BASELINE_TOKENS = 30000;
const DEFAULT_WINDOW = 256000;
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

function windowSize(input, models) {
  const param = (input.model_params || []).find((p) => p && p.id === 'context');
  const fromParam = param ? parseContextParam(param.value) : 0;
  if (fromParam > 0) return fromParam;
  const key = modelKey(input);
  if (key && models[key] > 0) return models[key];
  return DEFAULT_WINDOW;
}

function transcriptBytes(input) {
  try {
    return input.transcript_path ? fs.statSync(input.transcript_path).size : 0;
  } catch {
    return 0;
  }
}

function estimatePercent(input, state, models) {
  const fresh = Math.max(0, transcriptBytes(input) - (state.transcriptOffset || 0));
  const tokens =
    BASELINE_TOKENS + (state.carryTokens || 0) + (fresh + (state.toolBytes || 0)) / BYTES_PER_TOKEN;
  return Math.min(100, Math.round((tokens / windowSize(input, models)) * 100));
}

function handle(input) {
  const id = input.conversation_id;
  if (!id) return {};

  const stateFile = path.join(STATE_DIR, `${String(id).replace(/[^\w.-]/g, '_')}.json`);
  const state = readJson(stateFile, {});
  const models = readJson(MODELS_FILE, {});
  const event = input.hook_event_name;
  let out = {};

  if (event === 'postToolUse') {
    state.toolBytes = (state.toolBytes || 0) + Buffer.byteLength(String(input.tool_output || ''), 'utf8');
    const pct = estimatePercent(input, state, models);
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
    const pct = estimatePercent(input, state, models);
    if (pct >= LOW && /已完成[：:]/.test(text) && /验收[：:]/.test(text)) state.blockGiven = true;
    if (/请新开窗口/.test(text)) state.newWindowGiven = true;
  } else if (event === 'stop') {
    if (input.status === 'completed') {
      const pct = estimatePercent(input, state, models);
      if (pct >= HIGH && !state.newWindowGiven && !state.followupHigh) {
        state.followupHigh = true;
        out = { followup_message: highMessage(pct) };
      } else if (pct >= LOW && pct < HIGH && !state.blockGiven && !state.followupLow) {
        state.followupLow = true;
        out = { followup_message: lowMessage(pct) };
      }
    }
  } else if (event === 'preCompact') {
    const key = modelKey(input);
    if (key && input.context_window_size > 0) {
      models[key] = input.context_window_size;
      writeJson(MODELS_FILE, models);
    }
    const pct = Math.round(input.context_usage_percent || 0);
    const window = input.context_window_size || windowSize(input, models);
    Object.assign(state, {
      transcriptOffset: transcriptBytes(input),
      toolBytes: 0,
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
