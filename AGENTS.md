# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Send every new `bchd.conf` flag through `ini01` and compare with `=== 1`.** INI values read back as strings, so a `z.literal(0)` never matches and the flag cannot be turned off.
- **Keep `TARGETOS`/`TARGETARCH` in the `Dockerfile` without defaults.** A default shadows what buildx injects and pins every target to one architecture.
