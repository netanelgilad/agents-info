# agents-info

Like [`ci-info`](https://github.com/watson/ci-info), but for **AI agent runtimes**.

Right now it focuses on Clawdbot/Clawd signals (and the legacy Pi Coding Agent env var used by Clawdbot).

## Install

```bash
npm i agents-info
```

## Usage

```js
import { agentInfo } from 'agents-info';

console.log(agentInfo());
// => { vendor: 'clawdbot', agentId: 'main', agentDir: '/Users/.../.clawdbot/agents/main/agent', detectedBy: [...] }
```

## Detection

The library is conservative: it only reports a vendor when it sees strong signals.

### Clawdbot / Clawd

- `CLAWDBOT_AGENT_ID` (explicit override, if set)
- `CLAWDBOT_AGENT_DIR` (preferred)
  - If it matches `.../agents/<agentId>/agent`, we extract `<agentId>`.

### Legacy (Clawdbot)

- `PI_CODING_AGENT_DIR`

## API

### `agentInfo(env?)`
Returns:

```ts
type AgentInfo = {
  vendor: 'clawdbot' | 'pi-coding-agent' | 'unknown';
  agentId?: string;
  agentDir?: string;
  detectedBy: string[];
}
```

### `isAgent(vendor, env?)`
Convenience boolean.

## License
MIT
