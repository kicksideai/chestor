# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Exercise the actual test-only workspace helper with a fake host executor."""
from pathlib import Path
import subprocess
import unittest


class FixtureWorkspace(unittest.TestCase):
    def test_default_owned_root_validation_and_cleanup(self):
        source = (Path(__file__).resolve().parents[1] / 'test/src/fixture.lua').read_text()
        function = source.split('local function directory(', 1)[1].split('\nend\n\nlocal function register', 1)[0]
        function = 'local function directory(name, remove)' + function.split('\n', 1)[1] + '\nend\n'
        script = '''
local calls, root = {}, ""
local host = {run = function(args)
    calls[#calls + 1] = args
    if args[1] == "pwd" then return "/test/app" end
    if args[1] == "test" and args[3] == "/missing" then return nil, "missing root" end
    return ""
end}
package.preload.registry = function() return {get = function(id)
    assert(id == "app:fixture_workspace")
    return {meta = {root = root}}
end} end
errors = {INVALID = "invalid", new = function(value) return value.message end}
''' + function + '''
local path, err = directory("job-123")
assert(not err and path == "/test/app/.wippy/workspaces/job-123")
assert(calls[1][1] == "pwd" and calls[2][1] == "mkdir" and calls[2][4] == path)
calls = {}; root = "/owned/workspace"
path, err = directory("job-123")
assert(not err and path == "/owned/workspace/job-123")
assert(calls[1][1] == "test" and calls[1][3] == root)
assert(calls[2][1] == "mkdir" and calls[2][4] == path)
calls = {}; path, err = directory("job-123", true)
assert(not err and calls[2][1] == "rm" and calls[2][2] == "-rf" and calls[2][4] == path)
for _, bad in ipairs({"/", "relative", "/safe/../other", "/safe//nested", "/safe,other", "/safe=other"}) do
    root = bad; calls = {}; path, err = directory("job-123")
    assert(not path and err and #calls == 0, bad)
end
root = "/missing"; calls = {}; path, err = directory("job-123")
assert(not path and err == "missing root" and #calls == 1)
root = "/owned"; calls = {}; path, err = directory("../bad", true)
assert(not path and err and #calls == 0)
'''
        result = subprocess.run(['lua', '-'], input=script, text=True, capture_output=True)
        self.assertEqual(result.returncode, 0, result.stderr)


if __name__ == '__main__':
    unittest.main()
