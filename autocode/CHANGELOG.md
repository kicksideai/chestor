<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Changelog

## [0.1.35](https://github.com/kicksideai/chestor/compare/autocode-v0.1.34...autocode-v0.1.35) (2027-01-02)


### Features

* **autocode:** delegate run workers through an optional host contract ([#189](https://github.com/kicksideai/chestor/issues/189)) ([a59bdf8](https://github.com/kicksideai/chestor/commit/a59bdf8bc34ef6e10b17a006bb15f73b05678839))


### Bug Fixes

* **autocode:** long runs and image builds hold no slot that other jobs need ([#191](https://github.com/kicksideai/chestor/issues/191)) ([02019f5](https://github.com/kicksideai/chestor/commit/02019f5352bf8d8a9d028148f51357a2cb809211))

## [0.1.34](https://github.com/kicksideai/chestor/compare/autocode-v0.1.33...autocode-v0.1.34) (2026-12-25)


### Bug Fixes

* **chestor:** redact 5xx HTTP errors, migrate automation ports, and harden module boundaries ([#175](https://github.com/kicksideai/chestor/issues/175)) ([8006252](https://github.com/kicksideai/chestor/commit/8006252148875443d619105e495096f5c6ada9e7))

## [0.1.33](https://github.com/kicksideai/chestor/compare/autocode-v0.1.32...autocode-v0.1.33) (2026-12-24)


### Features

* **autocode:** ask before coding account, workspace, image and run tools run ([#136](https://github.com/kicksideai/chestor/issues/136)) ([0693410](https://github.com/kicksideai/chestor/commit/06934102c0a7812a59b37a31ee1acb64847a85c3))


### Bug Fixes

* **modules:** wire user-facing Hub READMEs and add contract guard ([#166](https://github.com/kicksideai/chestor/issues/166)) ([44d6ef4](https://github.com/kicksideai/chestor/commit/44d6ef4accb56122e2afca6f3666c77391094f5e))
* **ui:** severity text reads in both themes ([#143](https://github.com/kicksideai/chestor/issues/143)) ([5ee1681](https://github.com/kicksideai/chestor/commit/5ee16812e7ba4e1486058d7d9022967f78e60822))

## [0.1.32](https://github.com/kicksideai/chestor/compare/autocode-v0.1.31...autocode-v0.1.32) (2026-12-23)


### Features

* **autocode:** a run an agent started can't use a tool that asks for approval ([#145](https://github.com/kicksideai/chestor/issues/145)) ([8675834](https://github.com/kicksideai/chestor/commit/86758343e464f3941bd3fd9eb36870831605dff1))


### Bug Fixes

* **autocode:** bind bee.drivers:access_scope to platform members ([#163](https://github.com/kicksideai/chestor/issues/163)) ([b18ec81](https://github.com/kicksideai/chestor/commit/b18ec812696a6cfcff07c4c4823befa14fd84dc1))

## [0.1.31](https://github.com/kicksideai/chestor/compare/autocode-v0.1.30...autocode-v0.1.31) (2026-12-22)


### Bug Fixes

* **autocode:** log internal failures and return plain text ([9db4bca](https://github.com/kicksideai/chestor/commit/9db4bcab7d761a4d2c41a0f04811b6408e9ea08f))
* each module's description says what a person can do with it ([#142](https://github.com/kicksideai/chestor/issues/142)) ([a680ebc](https://github.com/kicksideai/chestor/commit/a680ebc30694658e7248dfbef5cfed217083bde1))
* routes answer errors with their own status ([7acd0e2](https://github.com/kicksideai/chestor/commit/7acd0e25b4a19b3a3296b7d43156cd5a5cf70f97))

## [0.1.30](https://github.com/kicksideai/chestor/compare/autocode-v0.1.29...autocode-v0.1.30) (2026-12-04)


### Bug Fixes

* **autocode:** support Claude setup tokens and account reconnection ([#117](https://github.com/kicksideai/chestor/issues/117)) ([40e3b96](https://github.com/kicksideai/chestor/commit/40e3b967e742120d4d7f8f2a224201ea9e6ac1a9))

## [0.1.29](https://github.com/kicksideai/chestor/compare/autocode-v0.1.28...autocode-v0.1.29) (2026-12-04)


### Bug Fixes

* **autocode:** settle failed runs in the worker ([#114](https://github.com/kicksideai/chestor/issues/114)) ([7165293](https://github.com/kicksideai/chestor/commit/71652930ad1d022d395419778d28ea810af71d8b))

## [0.1.28](https://github.com/kicksideai/chestor/compare/autocode-v0.1.27...autocode-v0.1.28) (2026-12-04)


### Bug Fixes

* **autocode:** add a forward migration for run verdicts ([#112](https://github.com/kicksideai/chestor/issues/112)) ([2c58475](https://github.com/kicksideai/chestor/commit/2c5847580c03e14b0e47283886e315c2920bab15))

## [0.1.27](https://github.com/kicksideai/chestor/compare/autocode-v0.1.26...autocode-v0.1.27) (2026-12-04)


### Bug Fixes

* **autocode:** report structured task outcomes ([#110](https://github.com/kicksideai/chestor/issues/110)) ([4c47ef9](https://github.com/kicksideai/chestor/commit/4c47ef92261572b272f13701c7b0ac396895252f))

## [0.1.26](https://github.com/kicksideai/chestor/compare/autocode-v0.1.25...autocode-v0.1.26) (2026-12-03)


### Bug Fixes

* **autocode:** report run timeouts and Docker outages ([#108](https://github.com/kicksideai/chestor/issues/108)) ([148525e](https://github.com/kicksideai/chestor/commit/148525e47b7d121e21c5164d7d9710c88d141ea0))

## [0.1.25](https://github.com/kicksideai/chestor/compare/autocode-v0.1.24...autocode-v0.1.25) (2026-12-03)


### Bug Fixes

* **autocode:** bind driver dependencies for fresh Hub installs ([#106](https://github.com/kicksideai/chestor/issues/106)) ([74da01b](https://github.com/kicksideai/chestor/commit/74da01b29e46b5abdb0c41d3ef407d5b62bb7933))

## [0.1.24](https://github.com/kicksideai/chestor/compare/autocode-v0.1.23...autocode-v0.1.24) (2026-12-03)


### Bug Fixes

* **autocode:** align nested namespaces with source folders ([#104](https://github.com/kicksideai/chestor/issues/104)) ([16210ee](https://github.com/kicksideai/chestor/commit/16210ee2c48fefd62261d530853a9bf2c189ee8d))
* **autocode:** deliver cancellation and report committed wake errors ([#101](https://github.com/kicksideai/chestor/issues/101)) ([89deabb](https://github.com/kicksideai/chestor/commit/89deabb12fe1ccd6b8c3606ff66f9b44c3a3ed80))
* **autocode:** give settings a dedicated namespace ([#100](https://github.com/kicksideai/chestor/issues/100)) ([45b507a](https://github.com/kicksideai/chestor/commit/45b507aee47a196fdf045e6d18032b51c59432bc))
* **autocode:** use public platform APIs and preserve native errors ([#102](https://github.com/kicksideai/chestor/issues/102)) ([190b967](https://github.com/kicksideai/chestor/commit/190b967157b19a9647dfc5618ab09af94025a78f))

## [0.1.23](https://github.com/kicksideai/chestor/compare/autocode-v0.1.22...autocode-v0.1.23) (2026-11-22)


### Bug Fixes

* **autocode:** identify the workflow arm on admission ([#92](https://github.com/kicksideai/chestor/issues/92)) ([197ab5b](https://github.com/kicksideai/chestor/commit/197ab5bfe68976246dcf213e256e8b33076170fb))

## [0.1.22](https://github.com/kicksideai/chestor/compare/autocode-v0.1.21...autocode-v0.1.22) (2026-11-21)


### Bug Fixes

* **autocode:** use the System Settings section header ([#84](https://github.com/kicksideai/chestor/issues/84)) ([e06dade](https://github.com/kicksideai/chestor/commit/e06dadefe47d31b2ce89dc769aeae259f6f68e57))

## [0.1.21](https://github.com/kicksideai/chestor/compare/autocode-v0.1.20...autocode-v0.1.21) (2026-11-21)


### Bug Fixes

* **autocode:** align settings with the shared section rail ([#81](https://github.com/kicksideai/chestor/issues/81)) ([0aaad1b](https://github.com/kicksideai/chestor/commit/0aaad1b30f1e328b04382af8e5fa58dc7e6570ab))
* **autocode:** redesign settings and provider account setup ([#80](https://github.com/kicksideai/chestor/issues/80)) ([9b244ce](https://github.com/kicksideai/chestor/commit/9b244ce26850f7475775e166948c4af4f26cc872))
* **autocode:** show section rail focus for keyboard navigation ([#82](https://github.com/kicksideai/chestor/issues/82)) ([51abee7](https://github.com/kicksideai/chestor/commit/51abee73dc20adc19afd2b5826c871d12c5bc472))
* **autocode:** unify settings and provider account management ([#78](https://github.com/kicksideai/chestor/issues/78)) ([0eaf702](https://github.com/kicksideai/chestor/commit/0eaf7022ff9e03874eec67eec3819fd3dd9e6b4e))

## [0.1.20](https://github.com/kicksideai/chestor/compare/autocode-v0.1.19...autocode-v0.1.20) (2026-11-19)


### Bug Fixes

* **autocode:** encrypt component account credentials ([d34a41d](https://github.com/kicksideai/chestor/commit/d34a41d5fea38a5c3db7e2b8f972ae8acfb87292))
* **autocode:** encrypt component account credentials ([#31](https://github.com/kicksideai/chestor/issues/31)) ([d34a41d](https://github.com/kicksideai/chestor/commit/d34a41d5fea38a5c3db7e2b8f972ae8acfb87292))
* **autocode:** require published Component credential support ([e12e3cc](https://github.com/kicksideai/chestor/commit/e12e3cc29187d90cfbcdc845f65d36529a5724fa))
* preserve account credentials and deletion progress ([6c67daa](https://github.com/kicksideai/chestor/commit/6c67daacbeff752f430cd6ad43eebb1ba5d6431e))

## [0.1.19](https://github.com/kicksideai/chestor/compare/autocode-v0.1.18...autocode-v0.1.19) (2026-11-18)


### Bug Fixes

* **autocode:** require Claude subscription login ([#72](https://github.com/kicksideai/chestor/issues/72)) ([89d15d6](https://github.com/kicksideai/chestor/commit/89d15d6c4c9d717339bece1c101a7bcf11f9b4f1))
* **ui:** adopt SDK 0.0.70 and guard renderer attachment ([#68](https://github.com/kicksideai/chestor/issues/68)) ([dbd81cf](https://github.com/kicksideai/chestor/commit/dbd81cf1834b4778dfe9f4ddd12260f5d233c835))

## [0.1.18](https://github.com/kicksideai/chestor/compare/autocode-v0.1.17...autocode-v0.1.18) (2026-11-17)


### Bug Fixes

* **autocode:** log segment suffixes without duplicate snapshots ([#66](https://github.com/kicksideai/chestor/issues/66)) ([026739a](https://github.com/kicksideai/chestor/commit/026739a2cea81130a741e811d854fc09550780ef))

## [0.1.17](https://github.com/kicksideai/chestor/compare/autocode-v0.1.16...autocode-v0.1.17) (2026-11-17)


### Bug Fixes

* **autocode:** confirm run retention decreases ([#64](https://github.com/kicksideai/chestor/issues/64)) ([16b56a1](https://github.com/kicksideai/chestor/commit/16b56a1fd1ea4524dbb16d3c2554bf70821e4149))

## [0.1.16](https://github.com/kicksideai/chestor/compare/autocode-v0.1.15...autocode-v0.1.16) (2026-11-17)


### Bug Fixes

* **autocode:** select traits in profile and task forms ([#62](https://github.com/kicksideai/chestor/issues/62)) ([67f13fa](https://github.com/kicksideai/chestor/commit/67f13fad2c963f8a43365385d1c318e7e41604cd))

## [0.1.15](https://github.com/kicksideai/chestor/compare/autocode-v0.1.14...autocode-v0.1.15) (2026-11-17)


### Bug Fixes

* **autocode:** preserve empty options and polish administration ([#54](https://github.com/kicksideai/chestor/issues/54)) ([72c91c1](https://github.com/kicksideai/chestor/commit/72c91c153329c5d21156843d818172de05687344))

## [0.1.14](https://github.com/kicksideai/chestor/compare/autocode-v0.1.13...autocode-v0.1.14) (2026-11-16)


### Bug Fixes

* **autocode:** derive gateway tools only from traits ([fb72131](https://github.com/kicksideai/chestor/commit/fb72131e9d1b09addbfaf698af5120b0ee45d2ff))
* **autocode:** read gateway tool bound from bee/drivers ([#56](https://github.com/kicksideai/chestor/issues/56)) ([ff9fd14](https://github.com/kicksideai/chestor/commit/ff9fd14bc912f15671cb89ea5fa480aeb7ef246f))

## [0.1.13](https://github.com/kicksideai/chestor/compare/autocode-v0.1.12...autocode-v0.1.13) (2026-11-16)


### Bug Fixes

* preserve web component host contracts and eager bundles ([#18](https://github.com/kicksideai/chestor/issues/18)) ([825ff94](https://github.com/kicksideai/chestor/commit/825ff945467715e4d7613667719e6e7173c558df))

## [0.1.12](https://github.com/kicksideai/chestor/compare/autocode-v0.1.11...autocode-v0.1.12) (2026-11-16)


### Bug Fixes

* **autocode:** replace streamed text with completion snapshots ([#49](https://github.com/kicksideai/chestor/issues/49)) ([9619bb2](https://github.com/kicksideai/chestor/commit/9619bb2e33e4f3f8ff0048ac0f4a0a4637631b8c))

## [0.1.11](https://github.com/kicksideai/chestor/compare/autocode-v0.1.10...autocode-v0.1.11) (2026-11-16)


### Bug Fixes

* **autocode:** resolve dynamic trait tool surfaces ([#47](https://github.com/kicksideai/chestor/issues/47)) ([8f1ebdf](https://github.com/kicksideai/chestor/commit/8f1ebdf4274c144678fcaf8ae456c9c25a4a9518))

## [0.1.10](https://github.com/kicksideai/chestor/compare/autocode-v0.1.9...autocode-v0.1.10) (2026-11-15)


### Code Refactoring

* **autocode:** create the greenfield schema without legacy upgrades ([#45](https://github.com/kicksideai/chestor/issues/45)) ([03e5f09](https://github.com/kicksideai/chestor/commit/03e5f09c02e71ed08e26945b9f4c65a98e23e063))

## [0.1.9](https://github.com/kicksideai/chestor/compare/autocode-v0.1.8...autocode-v0.1.9) (2026-11-15)


### Bug Fixes

* **autocode:** recover inherited runs using Docker evidence ([#43](https://github.com/kicksideai/chestor/issues/43)) ([fb6c29e](https://github.com/kicksideai/chestor/commit/fb6c29e5e73550521099c10602292cc49f021fdc))

## [0.1.8](https://github.com/kicksideai/chestor/compare/autocode-v0.1.7...autocode-v0.1.8) (2026-11-15)


### Bug Fixes

* **autocode:** recover parked runs during upgrades ([#41](https://github.com/kicksideai/chestor/issues/41)) ([636310f](https://github.com/kicksideai/chestor/commit/636310f8fc5ad7c4c49f8d1bb7a738f27d877268))

## [0.1.7](https://github.com/kicksideai/chestor/compare/autocode-v0.1.6...autocode-v0.1.7) (2026-11-14)


### Bug Fixes

* **autocode:** preserve cleanup and schedule queue expiry ([#39](https://github.com/kicksideai/chestor/issues/39)) ([db44bcc](https://github.com/kicksideai/chestor/commit/db44bcc806b1c29878cb4599c0204cdce9ae9115))

## [0.1.6](https://github.com/kicksideai/chestor/compare/autocode-v0.1.5...autocode-v0.1.6) (2026-11-14)


### Bug Fixes

* **autocode:** bound pending work and preserve UTF-8 output ([#37](https://github.com/kicksideai/chestor/issues/37)) ([9117aea](https://github.com/kicksideai/chestor/commit/9117aeaa0bea1fde3b1712a0a5fb49bb53f6f73a))

## [0.1.5](https://github.com/kicksideai/chestor/compare/autocode-v0.1.4...autocode-v0.1.5) (2026-11-14)


### Features

* **autocode:** bound run events and workflow delivery ([#36](https://github.com/kicksideai/chestor/issues/36)) ([6439cc6](https://github.com/kicksideai/chestor/commit/6439cc688edfbc115a6875402ef599513200f2df))
* **autocode:** freeze execution settings and enforce workspace isolation ([#33](https://github.com/kicksideai/chestor/issues/33)) ([d3841ac](https://github.com/kicksideai/chestor/commit/d3841ac1a10f6eaa2713a9d46ac3c47f5e5a0213))
* **autocode:** manage execution profiles and resource status in the interface ([#34](https://github.com/kicksideai/chestor/issues/34)) ([e858b9a](https://github.com/kicksideai/chestor/commit/e858b9a93d7187bc2bb39636278900f968e5d13a))
* **autocode:** retain account limit windows and normalized run usage ([#32](https://github.com/kicksideai/chestor/issues/32)) ([80502d3](https://github.com/kicksideai/chestor/commit/80502d3c7d354801b47babd7bbb6048dbf2d5e8f))

## [0.1.4](https://github.com/kicksideai/chestor/compare/autocode-v0.1.3...autocode-v0.1.4) (2026-11-10)


### Bug Fixes

* **autocode:** stop cancelled containers before launch and reverse the retention index ([#27](https://github.com/kicksideai/chestor/issues/27)) ([f348d02](https://github.com/kicksideai/chestor/commit/f348d02aab4af3843fa05bcdd71f28d5b5689694))

## [0.1.3](https://github.com/kicksideai/chestor/compare/autocode-v0.1.2...autocode-v0.1.3) (2026-11-09)


### Bug Fixes

* **autocode:** drain retained run history in bounded pages ([#25](https://github.com/kicksideai/chestor/issues/25)) ([22ee0d6](https://github.com/kicksideai/chestor/commit/22ee0d635757a6940567d5719f6623f115fb4c6d))

## [0.1.2](https://github.com/kicksideai/chestor/compare/autocode-v0.1.1...autocode-v0.1.2) (2026-11-06)


### Bug Fixes

* preserve component deletion acceptance and worker authority ([f8f2566](https://github.com/kicksideai/chestor/commit/f8f2566036d63ae515507e1c0d31a62ecd5bab61))
* preserve component deletion acceptance and worker authority ([eb8491a](https://github.com/kicksideai/chestor/commit/eb8491a5097dff80226e769e57594bae85d96dfc))

## [0.1.1](https://github.com/kicksideai/chestor/compare/autocode-v0.1.0...autocode-v0.1.1) (2026-10-31)


### Features

* **autocode:** add coding agent component package ([#10](https://github.com/kicksideai/chestor/issues/10)) ([dbc648a](https://github.com/kicksideai/chestor/commit/dbc648ad4c460bbe2a8397a0b52c6f99068d68bd))
* **autocode:** Pi, deep links, durable runs and builds, real-provider auth, and module-standard conformance ([#12](https://github.com/kicksideai/chestor/issues/12)) ([5ff0889](https://github.com/kicksideai/chestor/commit/5ff0889f9d87ccc0474df1c1295739e30a87643b))


### Bug Fixes

* **journal:** avoid vector fanout during semantic recall ([#13](https://github.com/kicksideai/chestor/issues/13)) ([09380a4](https://github.com/kicksideai/chestor/commit/09380a49c22e64322e0832d249d927590bfcb6ee))

## 0.1.0 (2026-10-22)

- Add coding agent accounts, images and workspaces, durable runs and image builds, workflow task Blocks, and management views.
