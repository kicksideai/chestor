<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Run workers

An installation can delegate agent execution to one trusted provider. Omit
`chestor.autocode:worker_driver_binding` or leave it empty to keep the embedded
Docker worker. That path opens no worker contract. Existing tasks, profiles and
the UI need no changes. Image build and approval still use Docker.

To delegate, implement `chestor.autocode:worker_driver` as a Wippy
`contract.binding`. Supply its ID in the host's Autocode dependency parameters.

```yaml
parameters:
  - name: chestor.autocode:worker_driver_binding
    value: host.workers:isolated
```

This is a deployment setting. A task cannot select a binding. Drain active
jobs and pending cleanup before changing providers. The runner opens the
binding before it requests an allocation. A binding that cannot be opened fails
the run with that reason and needs no release. Never retry that workload on
another host.

## Protocol

Each method takes one object and returns one object or a native error.
The key is the immutable `run_id`. Runner calls include the job's absolute
RFC 3339 `deadline` when available. Apply a bounded timeout to every provider
operation, including stop and cleanup. Report only safe diagnostics.

Errors from `execute`, `read` and `stop` keep their kind and retryability, plus
`details.code` when it is a lowercase dotted identifier such as
`host.image_rejected`. Autocode replaces their message and drops other details,
because they can carry private input.

- `acquire` takes owner_user_id, agent, image, workdir, mounts, volatile_paths and returns state ready or pending.
- `inspect` returns state absent, pending, ready, running, exited or failed.
- `execute` takes stdin and returns state running.
- `read` takes after, limit and returns lines and optional final code.
- `capture` takes path, limit in bytes and returns content.
- `stop` returns state stopped.
- `release` returns state released.
- `snapshot` takes host tool request for an active run and returns reference and revision, or an unsupported operation error.

- **Admission.** Verify the caller is the runner for lifecycle operations.
  The image carries id, ref, home, memory, cpus, pids_limit, gpus, network
  and extra_args. Resolve the exact approved image. A Docker image ID and an
  OCI distribution digest identify different objects. Mounts carry source,
  target and readonly. Volatile paths are relative to the image home.
  Enforce all isolation and resource settings or reject the request. Reject
  inaccessible host workspaces. Keep credentials off persistent storage.
- **Ownership.** Persist the allocation before acknowledging it. Repeat
  acquire with identical inputs must find the same allocation. Refuse
  conflicting input. Fence by resource UID and run ID, including delayed
  operations after release. The runner polls pending allocations and reads
  cancellation intent. Inspection is side effect free. Only absent means
  execution can safely restart before the run has started.
- **Execution.** Run the supplied private input once through the image shell
  with the approved working directory. Autocode already stages the login,
  clones the requested repository, configures MCP and launches the CLI.
  Never log stdin, file contents or gateway tokens. Stop must prevent a late
  execute even when cancellation races launch. Preserve login files until
  capture or release.
- **Output.** Read after zero or more complete lines, at most 128 per page.
  Return an array, including an empty array when idle. Repeat reads at a
  cursor must return the same prefix. Send an integer exit code from 0 to
  255 only on the final page. Bound memory and line size. Autocode handles
  redaction, oversized lines, agent events, usage and settlement. Correlate
  provider metrics by run ID.
- **Cleanup.** Stop and release are idempotent. Release also handles missing
  resources, failed admission, lost replies and partial execution. Confirm
  absence before acknowledging. The job persists the outcome before cleanup
  and can retry settlement. Give orphaned resources a finite lifetime.

## Testing a candidate

A host may grant a narrowly scoped MCP tool that snapshots a live worktree.
The gateway supplies `ctx.get("autocode_run_id")` from the authenticated action
and reserves that key. Treat it as correlation data. The tool must check the
actor, run ownership, active state, project access and snapshot authorization.
Never accept a caller-selected worker ID or grant the agent raw lifecycle
operations. The provider should return an immutable artifact reference and
its base revision, excluding credentials and scratch state. Only the host
tool calls snapshot. Autocode has no dependency on a Git host or test suite.

A workflow can pass the reference to an independent verifier. Require a
fresh check after every edit. A successful CLI exit alone cannot establish
the result of an external test.
