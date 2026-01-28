// src/index.ts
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
export {
  agentInfo,
  isAgent
};
//# sourceMappingURL=index.js.map