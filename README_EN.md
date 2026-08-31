# lucky-mcp

An MCP server that lets AI manage Lucky through its OpenToken API. Users provide only `LUCKY_BASE_URL` and `LUCKY_OPEN_TOKEN`.

The current catalog targets Lucky 3.0.0 and covers 300+ web-console API operations. Mutations of the Lucky administrator account, administrator password, and OpenToken are permanently blocked in code. Other cataloged operations remain available.

```json
{
  "mcpServers": {
    "lucky": {
      "command": "npx",
      "args": ["-y", "lucky-mcp"],
      "env": {
        "LUCKY_BASE_URL": "https://lucky.example.com:16601",
        "LUCKY_OPEN_TOKEN": "your-32-character-open-token"
      }
    }
  }
}
```

Lucky 3.0.0 displays terms limiting OpenToken use to personal learning, research, and debugging and prohibiting commercial use. Review the terms shown by your own Lucky version.

This is an unofficial project and does not include Lucky source files, captured frontend assets, credentials, tokens, or user configuration. See [README.md](README.md) for full documentation.
