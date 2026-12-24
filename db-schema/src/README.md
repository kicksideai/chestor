<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# chestor/db-schema

Schema components for tables, columns, relations, indexes, and layouts.

This module installs independently into a [KickSide](https://kickside.ai) host.

## Quick start

In **System → Modules**, select the package from the Wippy Hub and review its
requirements. For CLI dependency setup, run from the host application directory:

```sh
wippy add chestor/db-schema
wippy install
```

Apply host bindings and migrations through the application install plan.
Install with `chestor/workspace`. This module describes a schema; it does not provision an application database.

## Requirements

Wippy 0.3.x and `kickside/core` 0.3.62 or newer. Schema edits wait for their
committed batch to reach the read model before returning the schema.
The standalone harness uses SQLite and declares a PostgreSQL test profile.
Frontend development also uses Node.js 22, npm, and Make.

## Development

From this module directory:

```sh
make lockrefresh
make lint
make test
(cd test && wippy test --profile postgres --set vars.pg_database=kickside_readme_test)
```

Create a dedicated PostgreSQL database before the profile run and drop it
afterward. Set the `pg_host`, `pg_port`, `pg_username`, and `pg_password`
variables in the harness configuration for your test server.
Edit frontend source under `ui/` and run `make build` from this directory;
commit regenerated tracked assets with the source.

## Use

Create a DB Schema entry in Workspace and describe tables, columns, relations, indexes, and diagram layout. This is a schema model; it does not provision or mutate an application database. Component access and optional agent-tool policies remain separate.

### Agent tools

Tool names link to their input/output schemas. Capabilities and the caller’s
resource access determine which tools are available.

| Tool | Selection and paging inputs |
| --- | --- |
| [`GetDatabaseSchema`](https://github.com/kicksideai/chestor/blob/main/db-schema/src/traits/_index.yaml) | See the operation schema |
| [`EditDatabaseSchema`](https://github.com/kicksideai/chestor/blob/main/db-schema/src/traits/_index.yaml) | See the operation schema |

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan. Existing explicit bindings take precedence over defaults.

| Requirement | Declared default |
| --- | --- |
| [`chestor.db_schema:target_db`](https://github.com/kicksideai/chestor/blob/main/db-schema/src/_index.yaml) | Host supplies the value |
| [`chestor.db_schema:api_router`](https://github.com/kicksideai/chestor/blob/main/db-schema/src/_index.yaml) | Host supplies the value |
| [`chestor.db_schema:ui_server`](https://github.com/kicksideai/chestor/blob/main/db-schema/src/_index.yaml) | Host supplies the value |
| [`chestor.db_schema.security:user_security_scope`](https://github.com/kicksideai/chestor/blob/main/db-schema/src/security/_index.yaml) | `kickside.security.groups:members` |

## Links

- [KickSide](https://kickside.ai)
- [Module authoring](https://github.com/kicksideai/docs/blob/main/building-modules/index.md)
- [Wippy documentation](https://wippy.ai)
- [Wippy Hub](https://hub.wippy.ai/chestor/db-schema)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/chestor/blob/main/db-schema/LICENSE). Vendored dependencies retain their own licenses.
