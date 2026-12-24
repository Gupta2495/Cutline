# Cutline skills MCP

An open, read-only MCP server for the skills in this repository. It runs as a small Cloudflare Worker, needs no sign-in, holds no keys, and cannot change or run anything. It reads the public files of this repository at a fixed commit.

Address: `https://cutline-skills-mcp.gupta-nikhilesh24.workers.dev/mcp`

## Connect

Claude Code:

```sh
claude mcp add --transport http cutline https://cutline-skills-mcp.gupta-nikhilesh24.workers.dev/mcp
```

Claude on the web or desktop: Settings, Connectors, Add custom connector, paste the address, leave sign-in empty.

Cursor, VS Code and other clients:

```json
{ "mcpServers": { "cutline": { "url": "https://cutline-skills-mcp.gupta-nikhilesh24.workers.dev/mcp" } } }
```

## Tools

| Tool | Gives you |
| --- | --- |
| `list_styles` | styles by word, family or engine |
| `get_style` | look, motion rule, palette, render commands, prompt, links |
| `get_prompt` | the style's prompt with your topic, length and format filled in |
| `open_skill` | the instructions of a skill |
| `list_files` | the text files of a skill |
| `read_file` | one file, such as a style's render code |

Try: "Use cutline to find three styles for a story about a village well, show me their look and give me the prompt for the best one."

## Run your own

`worker.js` has no dependencies. Bind a KV namespace as `FILES` with one key, `SHA`, holding the commit to serve.
