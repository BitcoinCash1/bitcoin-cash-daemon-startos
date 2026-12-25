# Updating the upstream version

This package builds [BCHD](https://github.com/gcash/bchd/releases) from the release commit pinned in `upstream-project`.

The daily **Check Upstream** workflow runs `scripts/auto-bump.sh`, which does all
of this except the README and instructions references, and adds placeholder
English release notes that the translations are then added to. It stops without a
commit when a patch no longer applies to the new release. By hand:

1. Fetch the release tag in `upstream-project`, check out its commit, and stage the submodule pointer.
2. Review each patch in `patches/` against its retirement condition. The Dockerfile refuses to build if a remaining patch does not apply.
3. Compare the `go` line in `upstream-project/go.mod` with the `golang:` image in `Dockerfile` and the toolchain recommended in the upstream release notes.
4. Set `version` in `startos/versions/current.ts` to `<new version>:0` and rewrite `releaseNotes`. If
   the outgoing `current.ts` has an up migration, first keep it as `startos/versions/v<old version>.ts`
   and add it to `startos/versions/index.ts`.
5. Update version references in `README.md` and `instructions.md`.
