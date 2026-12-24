#!/usr/bin/env bash
# Bump the package to a new upstream BCHD release, commit it to master and
# release it.
#
#   scripts/auto-bump.sh <upstream-tag>      e.g. scripts/auto-bump.sh v0.22.5
#
# Sets startos/versions/current.ts to `<upstream>:0` (a new upstream always
# starts at package revision 0). If the outgoing current.ts carries an up
# migration, it is first kept as its own versions/v<version>.ts and added to
# the version graph, so installs older than it still run that migration.
# It moves the submodule upstream-project to the release's commit, checks that
# every patch in patches/ still applies there (if not, it stops without a
# commit) and, when the release's go.mod needs a newer Go, updates the golang
# build image in the Dockerfile. Then it commits the bump to master; Check
# Upstream then dispatches Tag and Release.
#
# DRY_RUN=1 edits and commits locally but skips the push.
set -euo pipefail

TAG="${1:-}"
if [ -z "$TAG" ]; then
  echo "Usage: $0 <upstream-tag>" >&2
  exit 1
fi
TAG="v${TAG#v}"
UPSTREAM="${TAG#v}"
VERSIONS_DIR=startos/versions
CURRENT_FILE=$VERSIONS_DIR/current.ts

CURRENT_VERSION=$(sed -nE "s/^[[:space:]]*version:[[:space:]]*'([^']+)'.*/\1/p" "$CURRENT_FILE" | head -1)
CURRENT_UPSTREAM="${CURRENT_VERSION%%:*}"
if [ "$CURRENT_UPSTREAM" = "$UPSTREAM" ]; then
  echo "Already at $UPSTREAM — no bump needed"
  exit 0
fi
# Never move the version downwards: StartOS cannot migrate to a lower upstream.
HIGHEST=$(printf '%s\n%s\n' "$CURRENT_UPSTREAM" "$UPSTREAM" | sort -V | tail -1)
if [ "$HIGHEST" = "$CURRENT_UPSTREAM" ]; then
  echo "::warning::Tag $TAG is older than the packaged version $CURRENT_UPSTREAM — refusing to downgrade"
  exit 0
fi
NEW_VERSION="${UPSTREAM}:0"
echo "Bumping $CURRENT_VERSION -> $NEW_VERSION"

# The release is built from the submodule, pinned to the tag's commit.
git submodule update --init --depth 1 upstream-project
git -C upstream-project fetch --quiet --depth 1 origin "+refs/tags/${TAG}:refs/tags/${TAG}"
git -C upstream-project checkout --quiet --detach "${TAG}^{commit}"
# A patch that no longer applies may be part of the release now, or may need
# work. Either way somebody has to look, so nothing is committed or released.
if ! git -C upstream-project apply --check "$PWD"/patches/*.patch; then
  echo "::error::A patch in patches/ does not apply to BCHD ${TAG}. Compare it with the release, see UPDATING.md, and bump by hand." >&2
  exit 1
fi
GO_NEEDED=$(sed -nE 's/^go[[:space:]]+([0-9]+\.[0-9]+).*/\1/p' upstream-project/go.mod | head -1)

python3 - "$VERSIONS_DIR" "$CURRENT_VERSION" "$NEW_VERSION" "$UPSTREAM" <<'PY'
import os, re, sys
versions_dir, old_version, new_version, upstream = sys.argv[1:]
current_path = os.path.join(versions_dir, 'current.ts')
index_path = os.path.join(versions_dir, 'index.ts')
src = open(current_path).read()

up = re.search(r"\n\s*up:\s*(.*?),\n\s*down:", src, re.S)
trivial = up is not None and re.fullmatch(
    r"async\s*\(\s*(\{\s*effects\s*\})?\s*\)\s*=>\s*\{\s*\}", up.group(1).strip())
if not trivial:
    ident = 'v_' + re.sub(r'[^0-9A-Za-z]', '_', old_version)
    name = 'v' + re.sub(r'[:]', '.', old_version)
    archived = os.path.join(versions_dir, name + '.ts')
    assert not os.path.exists(archived), archived + ' already exists'
    open(archived, 'w').write(
        src.replace('export const current =', f'export const {ident} =', 1))
    index = open(index_path).read()
    index = index.replace(
        "import { current } from './current'\n",
        f"import {{ current }} from './current'\nimport {{ {ident} }} from './{name}'\n", 1)
    index, n = re.subn(r"other:\s*\[", f"other: [{ident}, ", index, count=1)
    assert n == 1, 'other: [...] not found in versions/index.ts'
    open(index_path, 'w').write(index)
    print(f'Kept {old_version} as {archived}')

# The release notes are a placeholder; translations are added by hand afterwards.
open(current_path, 'w').write(f"""import {{ IMPOSSIBLE, VersionInfo }} from '@start9labs/start-sdk'

export const current = VersionInfo.of({{
  version: '{new_version}',
  releaseNotes: {{
    en_US: 'Updates Bitcoin Cash Daemon to upstream {upstream}.',
  }},
  migrations: {{
    up: async () => {{}},
    down: IMPOSSIBLE,
  }},
}})
""")
PY

if [ -n "$GO_NEEDED" ]; then
  GO_IMAGE=$(sed -nE 's/.*golang:([0-9]+\.[0-9]+)-.*/\1/p' Dockerfile | head -1)
  if [ -n "$GO_IMAGE" ] && [ "$(printf '%s\n%s\n' "$GO_IMAGE" "$GO_NEEDED" | sort -V | tail -1)" != "$GO_IMAGE" ]; then
    echo "Upstream needs Go $GO_NEEDED; moving the build image from Go $GO_IMAGE"
    sed -i -E "s|golang:${GO_IMAGE}-|golang:${GO_NEEDED}-|" Dockerfile
  fi
fi

git add "$VERSIONS_DIR" Dockerfile upstream-project
git -c user.name="github-actions[bot]" \
    -c user.email="github-actions[bot]@users.noreply.github.com" \
    commit -m "feat: bump BCHD to upstream ${TAG} (${NEW_VERSION})"

if [ "${DRY_RUN:-0}" = "1" ]; then
  echo "DRY_RUN: committed on master, not pushed"
  exit 0
fi

git push origin master
