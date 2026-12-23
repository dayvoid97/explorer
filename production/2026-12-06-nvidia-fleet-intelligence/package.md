# Story package: NVIDIA Fleet Intelligence (research phase 1)

**Brief:** `production/2026-12-06-nvidia-fleet-intelligence/brief.md`
**Scope of this table:** what NVIDIA's own pages say. Tier 1 here means "NVIDIA's primary statement"; it shows what NVIDIA claims, not that the claim is independently verified. Claude has not yet re-checked rows against live pages (the rows come from page reads by research subagents).

## 1. Fact table

| # | Claim | Source (name, date) | URL | Tier |
| - | --- | --- | --- | --- |
| 1 | NVIDIA "will require" Fleet Intelligence for non-US neocloud providers | NVIDIA press release, Nov 30, 2026 | https://nvidianews.nvidia.com/news/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs | 1 |
| 2 | NVIDIA describes it as a tool to "verify the identity and location of their products for BIS audits" | same | same | 1 |
| 3 | NVIDIA says it was introduced in 2025 and covers "over 100,000 datacenter GPUs in the field" | same | same | 1 |
| 4 | NVIDIA "will continue conducting post-shipment verifications at customer sites" | same | same | 1 |
| 5 | Same release: new board National Security and Export Control Oversight Committee; Chief Compliance Officer (reports to CEO and board, external candidates being evaluated); CSO reports to CEO; new global intelligence / national security team | same | same | 1 |
| 6 | Dec 10, 2025 NVIDIA blog (does not name Fleet Intelligence) describes an "opt-in, customer-installed service" monitoring GPU usage, configuration and errors | NVIDIA Newsroom blog, Dec 10, 2025 | https://blogs.nvidia.com/blog/optional-data-center-fleet-management-software/ | 1 |
| 7 | Same blog: the software "cannot modify GPU configurations or underlying operations"; telemetry is read-only; NVIDIA GPUs "do not have hardware tracking technology, kill switches and backdoors" | same | same | 1 |
| 8 | Forum post: a service to monitor "health and integrity" of datacenter GPU fleets, at no cost | NVIDIA Developer Forums, Mar 10, 2026 | https://forums.developer.nvidia.com/t/welcome-to-nvidia-fleet-intelligence/363067 | 1 |
| 9 | Technical blog: "now generally available," no cost to data center GPU owners, operators and cloud tenants; authors Christian Shrauder, Gail Frederick | NVIDIA Technical Blog, May 11, 2026 | https://developer.nvidia.com/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/ | 1 |
| 10 | Architecture: host-based agent streaming telemetry to a managed cloud service; uses GPUd and DCGM; attestation evidence sent to NVIDIA Remote Attestation Service (NRAS), pass/fail returned; checks run daily or on demand | same | same | 1 |
| 11 | Supports Vera Rubin, Blackwell, Hopper; attestation only on Vera Rubin and Blackwell (per the blog; the docs' platform table lists Ampere, Ada Lovelace, Hopper, Blackwell, Rubin and does not say which support attestation) | same; docs agent overview | same; https://docs.nvidia.com/fleet-intel/agent/overview/ | 1 |
| 12 | Agent is open source (github.com/NVIDIA/Fleet-Intelligence-Agent); service backend not stated to be open source | same | same | 1 |
| 13 | Agent is "read-only"; docs: "Read-only operations, no system modifications." Docs do not address what the backend can do | blog; docs | same; https://docs.nvidia.com/fleet-intel/agent/overview/ | 1 |
| 14 | Docs list per-machine fields: hostname, public and private IP, MAC addresses, GPU serial numbers and UUIDs, VBIOS/driver versions, disk serials, plus about 100 DCGM metrics | NVIDIA docs (no date shown; agent v1.6) | https://docs.nvidia.com/fleet-intel/latest/data-collection-rationale.md | 1 |
| 15 | Inventory API: each node has a `location` object (city, country, latitude, longitude, region). The docs do not say how location is derived | NVIDIA docs API reference | https://docs.nvidia.com/fleet-intel/api-explorer/reports/get-v-1-reports-inventory/ | 1 |
| 16 | Inventory reports can be signed (cosign); NVIDIA does not publish signatures to a public transparency log | NVIDIA docs, Reports | https://docs.nvidia.com/fleet-intel/reports/ | 1 |
| 17 | Backend enrollment is "required to export telemetry"; optional for local scans and offline file collection | NVIDIA docs, getting started | https://docs.nvidia.com/fleet-intel/agent/1.6/getting-started.md | 1 |
| 18 | Huang, Dec 3 hearing: Fleet Intelligence "allows us to verify the identity and the location of our chips" held by customers' customers | Hearing transcript (our article of Dec 3) | `src/app/blog/posts/jensen-huang-senate-banking-hearing-transcript-december-3-2026.md`; primary record still to obtain | 2 (to upgrade) |
| 19 | Technical blog: built with feedback from early-access customers including NVIDIA Cloud Partners, Lambda and IREN; Lambda's Chuan Li is quoted praising it (promotional) | NVIDIA Technical Blog, May 11, 2026 (from raw-research.txt) | https://developer.nvidia.com/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/ | 1 |
| 20 | Same blog: built on learnings from running NVIDIA's own fleet of "hundreds of thousands of GPUs" on DGX Cloud. Stated purposes are power, temperature, performance, health and ROI; it does not mention export controls or smuggling | same | same | 1 |
| 21 | Same blog: location in the product is a view grouping: "compute zones, including groups of nodes enrolled in the same physical or cloud location" | same | same | 1 |
| 22 | Agent README: under 500 MB RAM and under 1% CPU; exports via local HTTP API, local files (offline) or OTLP; Apache 2.0; built on leptonai/gpud | NVIDIA GitHub README (from raw-research.txt; date and version not shown) | https://github.com/NVIDIA/Fleet-Intelligence-Agent | 1 |
| 23 | README: node identity and enrollment credentials live in `/var/lib/fleetint/fleetint.state`; deleting it "may then generate a new node identity" and a separate record for the same physical node | same | same | 1 |
| 24 | Huang told lawmakers NVIDIA "developed software technologies that are installed in the data centers" to verify GPU identity and location; began after diversion reports; deployed 2025; 100,000 GPUs (Stocktwits paraphrase and quote) | Stocktwits via Yahoo Finance, Dec 2026 | URL needed | 3, trace to hearing record |
| 25 | Opinion: investor @GavinSBaker defends Huang, says smuggling "impossible to stop entirely." His factual claims (DOJ says Huang is not a target; GPU worth twice its weight in cocaine) are unverified | X post, Dec 4, 2026 (date inferred from "yesterday's hearing") | URL needed | 3, opinion only |
| 26 | Reuters (Dec 10, 2025, anonymous sources): NVIDIA built location verification tech that would use the time delay in communicating with servers; demonstrated privately; optional customer-installed update. Read only in an Investing.com rewrite; precision, GPU generations and expert critiques in search snippets are NOT confirmed | Reuters via Investing.com (Ambar Warrick), Dec 10, 2025 | https://uk.investing.com/news/stock-market-news/nvidia-builds-chip-location-verification-tech-amid-smuggling-concerns-reuters-4409904 | 2 (rewrite; find Reuters original) |
| 27 | BIS interim final rule on remote access to advanced chips, per BIS statement pasted in raw-research.txt; Federal Register document 2026-23529, URL dated 2026/11/19. Rule text NOT read (Federal Register fetch redirected) | BIS statement; Federal Register | https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors | 1 (text unread) |
| 28 | NVIDIA press release section heading: "Deploying Fleet Intelligence: Technology to Combat Smuggling and Diversion"; also confirmed by second read: developer blog has no mention of export, smuggling, location verification, BIS or diversion | NVIDIA, Nov 30, 2026; May 11, 2026 | see rows 1 and 9 | 1 |

## 2. The tension (draft)
NVIDIA says the tool verifies where chips are. NVIDIA's own documentation shows an IP-and-hardware-identity telemetry agent and a location field, but never explains how a chip's physical location is proven.

## 3. Open conflicts and gaps in NVIDIA's own material
1. Dec 2025 blog says "optional"; Nov 2026 release says "require." The Dec 2025 blog never names Fleet Intelligence, so confirm it is the same product.
2. Press release says "introduced in 2025"; GA stated as May 11, 2026.
3. "Hardware tracking" is denied (row 7) while location verification is claimed (row 2). The mechanism is not described.
4. Forum post says AI models predict failures now; blog says predictive models are a future release.
5. Docs show no retention periods, no access-control statement for NVIDIA staff, no air-gap description, no publication dates.
7. Origin story conflict: Huang says development began after diversion reports (row 24); the May blog frames it as an operations product built from DGX Cloud experience (row 20). Both can be true; the article should show who said what and when.
8. Coverage numbers differ: "hundreds of thousands of GPUs" is NVIDIA's own fleet (row 20); "over 100,000" is customer GPUs covered (row 3). Do not conflate them.
9. Attestation is Blackwell and Rubin only (row 11). Which chips were actually smuggled (Hopper or Blackwell) is not in our sources yet.
10. Not yet read: agent Configuration and Usage pages, Out-of-Band collector, data retention API, attestation docs (https://docs.nvidia.com/attestation/index.html).

## 4. Excluded (Tier 3, not for facts)
aistockwire.com, stocktitan.net, shattered.io, stackademic.com and convergedigest.com surfaced in search. Shattered.io's claim that Huang "admits gaps" needs a Tier 1/2 source before use.

## 5. Build status (Dec 6, 2026)
Built on branch `feature/fleet-intelligence`, nothing committed: two articles (`nvidia-fleet-intelligence-chip-smuggling`, `nvidia-fleet-intelligence-what-it-collects`), section page `/fleet-intelligence`, homepage band, sitemap entry, two covers. Open before publishing: author position disclosure (placeholder in both articles), Federal Register rule text, Reuters original, official hearing record, expert views on location spoofing.
