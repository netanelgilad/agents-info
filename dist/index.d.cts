type AgentVendor = 'clawdbot' | 'pi-coding-agent' | 'unknown';
type AgentInfo = {
    /** The "ecosystem" / runner that spawned the process. */
    vendor: AgentVendor;
    /** Optional agent id/name within that ecosystem (e.g. "main"). */
    agentId?: string;
    /** Optional absolute path to agent directory (if available). */
    agentDir?: string;
    /** Raw evidence (env vars, parsed values) for debugging. */
    detectedBy: string[];
};
/**
 * Detect the AI agent context that spawned the current process.
 *
 * This package is intentionally conservative: it only returns a vendor/id
 * when it sees strong signals.
 */
declare function agentInfo(env?: NodeJS.ProcessEnv): AgentInfo;
declare function isAgent(vendor: AgentVendor, env?: NodeJS.ProcessEnv): boolean;

export { type AgentInfo, type AgentVendor, agentInfo, isAgent };
