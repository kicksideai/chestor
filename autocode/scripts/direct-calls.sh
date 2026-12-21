#!/bin/sh
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
# Every place in src that calls a registry function itself, as
# "file count", with one count for the executor and one for the call.
# service/gateway.lua is the only one that calls a tool of the agent: it asks the approval guard
# first. service/gateway_surface.lua calls the build function a trait declares, which returns the
# trait's tools and runs before the agent does. The others call functions of this module or of the
# platform. A new place is added here with its reason.
# The check counts lines per file: it notices an added call, not one exchanged for another.
set -eu
cd "$(dirname -- "$0")/.."

expected=$(cat <<'LIST'
src/blocks/arm.lua 1
src/domain/live.lua 1
src/infrastructure/workspaces.lua 1
src/runner/image.lua 2
src/runner/run.lua 1
src/runner/run_io.lua 1
src/service/gateway.lua 2
src/service/gateway_surface.lua 2
src/service/owner.lua 1
src/service/workflow_resume.lua 1
LIST
)
actual=$(grep -rE 'funcs\.new\(|(funcs|owner|requester|caller)(\.|:)(call|async)\(' src --include='*.lua' | cut -d: -f1 | LC_ALL=C sort | uniq -c | awk '{print $2, $1}')
if [ "$actual" != "$expected" ]; then
    echo "direct function calls differ from the declared list in autocode/scripts/direct-calls.sh:"
    printf '%s\n' "$actual"
    exit 1
fi
