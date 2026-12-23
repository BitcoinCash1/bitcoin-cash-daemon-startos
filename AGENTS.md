# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

**Start every task at the recipe index** — `../start-technologies/projects/start-sdk/docs/src/recipes.md`
(or <https://docs.start9.com/packaging/recipes.html>). It maps an intent ("prompt the user to create
admin credentials", "expose a web UI") to the constructs, the reference pages, and a named production
package to copy. Find the recipe before you read this package's neighbours: a package you reach by
grepping may be non-conformant, and the recipe outranks it.

Freshly scaffolded? Work the
[New Package Checklist](../start-technologies/projects/start-sdk/docs/src/new-package-checklist.md)
(or <https://docs.start9.com/packaging/new-package-checklist.html>) from top to bottom. It is a
guide page, not a file in this repo — read it, don't copy it in.

Keep `README.md` (technical reference for an AI support or administering agent) and
`instructions.md` (end-user docs) in sync with your changes. This file restates neither:
whoever changes the package has both, so it carries only what they don't — repo mechanics,
a change that looks right and is not, where the next thing gets added, a naming trap, a
build or test invocation particular to this repo.

**Fix a defect you spot rather than reporting it** — you have the package open and the
context to be sure. File **a GitHub issue on this repo** only when the call isn't yours to
make: you can't pin the cause down, two defensible fixes exist, or it's too large to ride on
the work in hand. An open issue is a report, not a queue — implement one when you're asked
to or when it's labelled `Approved`, then close it with `Closes #<n>`.

Don't record work in the repo instead: no `TODO.md`, no `NOTES.md`, no `PLAN.md`. What you
verified, tried, and decided belongs in the commit message and the PR body.

## This repo

- **Don't declare the RPC or gRPC binds as `protocol: 'http'`.** BCHD terminates TLS itself on both, and an HTTP declaration breaks gRPC forwarding through the proxy.
- **Don't probe a TLS port by opening a socket.** The Go server logs every bare connect-and-close as a failed handshake; read LISTEN state from `/proc/1/net/tcp{,6}` as the gRPC and stunnel checks do.
- **Send every new `bchd.conf` flag through `ini01` and compare with `=== 1`.** INI values read back as strings, so a `z.literal(0)` never matches and the flag cannot be turned off.
- **Keep `TARGETOS`/`TARGETARCH` in the `Dockerfile` without defaults.** A default shadows what buildx injects and pins every target to one architecture.
- **`--blockprioritysize=0` is deliberate.** Block templates are filled by fee from the first byte; BCHD's default priority phase plus a 0-byte `blockminsize` can leave low-fee and deep unconfirmed-chain transactions out of `getblocktemplate` on a backlog.
- **User-visible strings go through `i18n()`.** Every key lives in `startos/i18n/dictionaries/default.ts` with Spanish, German, Polish and French in `translations.ts`; a reworded string is a new key with new translations, and an unused key is dropped. Manifest and dependency descriptions are locale objects in `startos/manifest/i18n.ts`.

## Repository conventions

This repo is the original the Start9-Community copy is imported from. Keep it a
near-replica of that copy: every difference must be one of those listed below.

- **Syncing with Start9-Community:** `git merge` their `master` into ours, never
  rebase or force-push. Take their side for packaging, layout, docs and CI;
  keep only the deliberate differences below.
- **Branches:** `master` is released — every push to it runs Tag and Release,
  including the auto-bump's deploy-key push. The ruleset on `master`
  rejects a `GITHUB_TOKEN` push; only admins and deploy keys bypass it.
  `next` is kept on purpose: Start9's Sync Next workflow mirrors `master` into
  it, so do not delete it.
- **Versions:** `<upstream>:<revision>` in `startos/versions/current.ts`; an
  earlier version keeps its own `startos/versions/v<version>.ts` only while its
  up migration still has to run for older installs. Never change the upstream
  part by hand; a new upstream starts at `:0` (the auto-bump does this, and
  first keeps an outgoing `current.ts` with a migration as its own file). The
  revision is bumped only when the maintainer decides — never for alignment,
  template, docs, CI or archive changes. A version number can exist on both
  this repo and Start9-Community with different contents (`0.22.2:3`), so a
  migration that both lines need runs from `current.ts` as well and must be
  safe to run twice.
- **`assets/` vs `archive/`:** `assets/` is packed into the s9pk as a whole. Here
  it holds Start9's files (`bchd-logo.svg`, used by the README, `icon.svg` and
  `instructions.md`); leave them as Start9 has them. `archive/` holds reference
  material (`ABOUT.md`, picture variants) and is not packed. Never delete
  anything in `archive/`.
- **What StartOS shows:** name from `title` in `startos/manifest/index.ts`,
  description and About text from `short`/`long` in `startos/manifest/i18n.ts`,
  Instructions tab from `instructions.md` (required), logo from `icon.png`.
- **Commit and PR hygiene:** no session links, `Co-Authored-By` trailers or
  "Generated with" footers in commit messages, PR descriptions or comments.
  The Session Link Guard workflow fails any PR or push that carries one.
  Commits are authored by the maintainer, and all repository text (code
  comments, docs, commit messages, PR text) is written in the maintainer's
  voice, without naming the tools used to produce it.
- **Toolchain:** always follow the latest Start9 tooling — the newest
  `@start9labs/start-sdk` on npm (pinned exactly, with the `overrides` entry),
  the newest `start-cli` release, and the latest `Start9Labs/hello-world-startos`
  template. Its boilerplate files (`Makefile`, `tsconfig.json`, `.gitignore`,
  `.dockerignore`, `CLAUDE.md`, `startos/index.ts`, `startos/sdk.ts`,
  `startos/i18n/index.ts`, `startos/versions/index.ts`) stay byte-identical to
  it unless a difference is listed below. The shared workflows follow
  Start9-Community's copy, which tracks the template. When the template, SDK
  or CLI moves, update every package.
- **Deliberate differences from Start9-Community:** the newer upstream BCHD
  (`ARG BCHD_VERSION`/`ARG BCHD_SHA256` and the Go build image in the
  `Dockerfile`); `--blockprioritysize=0` in `main.ts` (block templates filled
  by fee); `--reindexchainstate` only on the first launch, which needs BCHD
  0.22.3 or newer (0.22.2 does not continue an unfinished rebuild);
  `minrelaytxfee` must be above 0; translations in `startos/i18n/` and `startos/manifest/i18n.ts`
  (Spanish, German, Polish and French, as in the hello-world template;
  Start9-Community's copy has none); `startos/sdk.ts`, `.gitignore` and the
  `Makefile` `ARCHES :=` synced to the hello-world template; `riscv` in the
  Makefile `ARCHES` (BCHD is pure Go and builds for it); `current.ts` also
  running the `0.22.2:3` migration; `check-upstream.yml` +
  `scripts/auto-bump.sh` (daily upstream check; bumps the version, the source
  archive's SHA-256 and, when `go.mod` needs it, the Go image; commits the bump
  to `master` through `scripts/with-deploy-key.sh`, whose push starts Tag and Release); `dependabot.yml`; `session-link-guard.yml`; `archive/`; the
  matching README notes.
