# Changelog

## [0.2.15](https://github.com/kicksideai/chestor/compare/graph-v0.2.14...graph-v0.2.15) (2026-12-30)


### Bug Fixes

* **workspace:** enforce typed share subjects, canonical owner guard, and query error propagation ([#184](https://github.com/kicksideai/chestor/issues/184)) ([71acddb](https://github.com/kicksideai/chestor/commit/71acddb8fd7a5263556ef392b0e55919e5846765))

## [0.2.14](https://github.com/kicksideai/chestor/compare/graph-v0.2.13...graph-v0.2.14) (2026-12-28)


### Bug Fixes

* **roadmap,graph,db-schema:** token-matched draft failure recovery and safe undo/redo order ([#180](https://github.com/kicksideai/chestor/issues/180)) ([d8924e7](https://github.com/kicksideai/chestor/commit/d8924e728b7360d44430c7c6a5a73dbf1d5adb21))

## [0.2.13](https://github.com/kicksideai/chestor/compare/graph-v0.2.12...graph-v0.2.13) (2026-12-28)


### Bug Fixes

* **roadmap,graph,db-schema:** serialize rapid edits and preserve local draft state ([#179](https://github.com/kicksideai/chestor/issues/179)) ([1c6541e](https://github.com/kicksideai/chestor/commit/1c6541e6d80fd815d6afaba8a07d44350f3020fe))
* **ui:** surface journal graph errors, encode API path IDs, and remove dead EdgePanel chip button ([#177](https://github.com/kicksideai/chestor/issues/177)) ([046f410](https://github.com/kicksideai/chestor/commit/046f4108336787301c836c5517c543742da5d314))

## [0.2.12](https://github.com/kicksideai/chestor/compare/graph-v0.2.11...graph-v0.2.12) (2026-12-25)


### Bug Fixes

* **chestor:** redact 5xx HTTP errors, migrate automation ports, and harden module boundaries ([#175](https://github.com/kicksideai/chestor/issues/175)) ([8006252](https://github.com/kicksideai/chestor/commit/8006252148875443d619105e495096f5c6ada9e7))

## [0.2.11](https://github.com/kicksideai/chestor/compare/graph-v0.2.10...graph-v0.2.11) (2026-12-25)


### Bug Fixes

* **graph:** ignore stale projection reads after local graph edits ([#169](https://github.com/kicksideai/chestor/issues/169)) ([590c8da](https://github.com/kicksideai/chestor/commit/590c8dacbbc0155d68d09cbc1dd44fd1be362d69))

## [0.2.10](https://github.com/kicksideai/chestor/compare/graph-v0.2.9...graph-v0.2.10) (2026-12-24)


### Bug Fixes

* **modules:** wire user-facing Hub READMEs and add contract guard ([#166](https://github.com/kicksideai/chestor/issues/166)) ([44d6ef4](https://github.com/kicksideai/chestor/commit/44d6ef4accb56122e2afca6f3666c77391094f5e))
* **ui:** severity text reads in both themes ([#143](https://github.com/kicksideai/chestor/issues/143)) ([5ee1681](https://github.com/kicksideai/chestor/commit/5ee16812e7ba4e1486058d7d9022967f78e60822))

## [0.2.9](https://github.com/kicksideai/chestor/compare/graph-v0.2.8...graph-v0.2.9) (2026-12-23)


### Bug Fixes

* **graph:** refresh open graph on thread append events ([#158](https://github.com/kicksideai/chestor/issues/158)) ([6e6db1b](https://github.com/kicksideai/chestor/commit/6e6db1b5f9748a209b3ae9f9537381b4c5fa2219))

## [0.2.8](https://github.com/kicksideai/chestor/compare/graph-v0.2.7...graph-v0.2.8) (2026-12-22)


### Bug Fixes

* each module's description says what a person can do with it ([#142](https://github.com/kicksideai/chestor/issues/142)) ([a680ebc](https://github.com/kicksideai/chestor/commit/a680ebc30694658e7248dfbef5cfed217083bde1))
* **graph:** answer route errors with their own status ([a09c0d5](https://github.com/kicksideai/chestor/commit/a09c0d54cf288d7c94570474f655491db7d7908e))
* routes answer errors with their own status ([7acd0e2](https://github.com/kicksideai/chestor/commit/7acd0e25b4a19b3a3296b7d43156cd5a5cf70f97))

## [0.2.7](https://github.com/kicksideai/chestor/compare/graph-v0.2.6...graph-v0.2.7) (2026-12-21)


### Bug Fixes

* **ui:** journal and graph text is readable, cut names show in full, empty states are the shared ones ([#140](https://github.com/kicksideai/chestor/issues/140)) ([fd3fc39](https://github.com/kicksideai/chestor/commit/fd3fc395e94fc16716d92e408fdb4e47f3e60d8c))

## [0.2.6](https://github.com/kicksideai/chestor/compare/graph-v0.2.5...graph-v0.2.6) (2026-12-20)


### Bug Fixes

* **workspace:** one view per open entry; editor layout findings ([#131](https://github.com/kicksideai/chestor/issues/131)) ([937b1a5](https://github.com/kicksideai/chestor/commit/937b1a5ae933bd72eccad437c6311f3159d4b52b))

## [0.2.5](https://github.com/kicksideai/chestor/compare/graph-v0.2.4...graph-v0.2.5) (2026-12-07)


### Bug Fixes

* await committed projection writes ([#123](https://github.com/kicksideai/chestor/issues/123)) ([4d6343f](https://github.com/kicksideai/chestor/commit/4d6343f681b2a060ba35190698deb06b4adfdfa3))

## [0.2.4](https://github.com/kicksideai/chestor/compare/graph-v0.2.3...graph-v0.2.4) (2026-11-18)


### Bug Fixes

* **ui:** adopt SDK 0.0.70 and guard renderer attachment ([#68](https://github.com/kicksideai/chestor/issues/68)) ([dbd81cf](https://github.com/kicksideai/chestor/commit/dbd81cf1834b4778dfe9f4ddd12260f5d233c835))

## [0.2.3](https://github.com/kicksideai/chestor/compare/graph-v0.2.2...graph-v0.2.3) (2026-11-16)


### Bug Fixes

* preserve web component host contracts and eager bundles ([#18](https://github.com/kicksideai/chestor/issues/18)) ([825ff94](https://github.com/kicksideai/chestor/commit/825ff945467715e4d7613667719e6e7173c558df))

## [0.2.2](https://github.com/kicksideai/chestor/compare/graph-v0.2.1...graph-v0.2.2) (2026-11-10)


### Bug Fixes

* rebuild packages without baked default bindings ([#29](https://github.com/kicksideai/chestor/issues/29)) ([c05c730](https://github.com/kicksideai/chestor/commit/c05c730ba5a0569a981839192da0fa41e644a48d))

## 0.2.1 (2026-10-17)

- Align module requirements with registry entry bindings and refresh packaged documentation.

## 0.1.30 (2026-10-08)

- fix: bound agent tool results and derive model checkpoint budgets (3ec1158)
- chore: refresh locks to latest published dependencies (eab13f2)
- build: rebuild bundles from source (1a96054)
- chore: refresh locks to latest published dependencies (a481a07)
- Declare platform Members defaults for component module access (fef3dea)
- Preserve default tool authority and expose explicit group capabilities (2aa1d1e)
- Add selectable module access policies and native scope tests (9a4482e)
- test: declare local siblings and refresh harness dependencies (5ef9600)
- fix(chestor): preserve access denial statuses and pinned placement (6e4b043)
- chore(release): synchronize published Hub versions and baseline (9e4d4b8)

## 0.1.27

Current published Hub version.
