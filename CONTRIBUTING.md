# Contributing

Contributions for new Lucky versions are welcome.

1. Keep captured frontend files under `.capture/`; never commit them.
2. Run `npm run catalog` and review the generated JSON and Markdown diff.
3. Add tests for changed methods, paths, and security behavior.
4. Run `npm run check`.
5. Remove all addresses, rule names, tokens, passwords, domains, IPs, logs, and exported configuration belonging to a real installation.

An interface is `frontend-static` when confirmed from a versioned frontend bundle and `live-read` or `live-lifecycle` only when verified on a matching instance.
