"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  agentInfo: () => agentInfo,
  isAgent: () => isAgent
});
module.exports = __toCommonJS(index_exports);
function parseAgentIdFromAgentDir(dir) {
  const m = dir.replace(/\\/g, "/").match(/\/agents\/([^/]+)\/agent\/?$/);
  return m?.[1];
}
function agentInfo(env = process.env) {
  const detectedBy = [];
  if (env.CLAWDBOT_AGENT_ID) {
    detectedBy.push("CLAWDBOT_AGENT_ID");
    return {
      vendor: "clawdbot",
      agentId: env.CLAWDBOT_AGENT_ID,
      agentDir: env.CLAWDBOT_AGENT_DIR,
      detectedBy
    };
  }
  if (env.CLAWDBOT_AGENT_DIR) {
    detectedBy.push("CLAWDBOT_AGENT_DIR");
    const agentId = parseAgentIdFromAgentDir(env.CLAWDBOT_AGENT_DIR);
    if (agentId) detectedBy.push("parse(agentId from CLAWDBOT_AGENT_DIR)");
    return {
      vendor: "clawdbot",
      agentId,
      agentDir: env.CLAWDBOT_AGENT_DIR,
      detectedBy
    };
  }
  if (env.PI_CODING_AGENT_DIR) {
    detectedBy.push("PI_CODING_AGENT_DIR");
    const agentId = parseAgentIdFromAgentDir(env.PI_CODING_AGENT_DIR);
    if (agentId) detectedBy.push("parse(agentId from PI_CODING_AGENT_DIR)");
    return {
      vendor: "pi-coding-agent",
      agentId,
      agentDir: env.PI_CODING_AGENT_DIR,
      detectedBy
    };
  }
  return { vendor: "unknown", detectedBy };
}
function isAgent(vendor, env = process.env) {
  return agentInfo(env).vendor === vendor;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  agentInfo,
  isAgent
});
//# sourceMappingURL=index.cjs.map