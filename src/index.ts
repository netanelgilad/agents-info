export type AgentVendor =
  | 'clawdbot'
  | 'pi-coding-agent'
  | 'unknown';

export type AgentInfo = {
  /** The "ecosystem" / runner that spawned the process. */
  vendor: AgentVendor;
  /** Optional agent id/name within that ecosystem (e.g. "main"). */
  agentId?: string;
  /** Optional absolute path to agent directory (if available). */
  agentDir?: string;
  /** Raw evidence (env vars, parsed values) for debugging. */
  detectedBy: string[];
};

function parseAgentIdFromAgentDir(dir: string): string | undefined {
  // Typical: ~/.clawdbot/agents/<agentId>/agent
  // Also allow: .../agents/<agentId>/agent/
  const m = dir.replace(/\\/g, '/').match(/\/agents\/([^/]+)\/agent\/?$/);
  return m?.[1];
}

/**
 * Detect the AI agent context that spawned the current process.
 *
 * This package is intentionally conservative: it only returns a vendor/id
 * when it sees strong signals.
 */
export function agentInfo(env: NodeJS.ProcessEnv = process.env): AgentInfo {
  const detectedBy: string[] = [];

  // 1) Explicit overrides (user-controlled)
  if (env.CLAWDBOT_AGENT_ID) {
    detectedBy.push('CLAWDBOT_AGENT_ID');
    return {
      vendor: 'clawdbot',
      agentId: env.CLAWDBOT_AGENT_ID,
      agentDir: env.CLAWDBOT_AGENT_DIR,
      detectedBy
    };
  }

  // 2) Clawdbot / Clawd
  if (env.CLAWDBOT_AGENT_DIR) {
    detectedBy.push('CLAWDBOT_AGENT_DIR');
    const agentId = parseAgentIdFromAgentDir(env.CLAWDBOT_AGENT_DIR);
    if (agentId) detectedBy.push('parse(agentId from CLAWDBOT_AGENT_DIR)');
    return {
      vendor: 'clawdbot',
      agentId,
      agentDir: env.CLAWDBOT_AGENT_DIR,
      detectedBy
    };
  }

  // 3) Legacy embedded Pi agent env (kept for backwards compat in clawdbot)
  if (env.PI_CODING_AGENT_DIR) {
    detectedBy.push('PI_CODING_AGENT_DIR');
    const agentId = parseAgentIdFromAgentDir(env.PI_CODING_AGENT_DIR);
    if (agentId) detectedBy.push('parse(agentId from PI_CODING_AGENT_DIR)');
    return {
      vendor: 'pi-coding-agent',
      agentId,
      agentDir: env.PI_CODING_AGENT_DIR,
      detectedBy
    };
  }

  return { vendor: 'unknown', detectedBy };
}

export function isAgent(vendor: AgentVendor, env: NodeJS.ProcessEnv = process.env): boolean {
  return agentInfo(env).vendor === vendor;
}
