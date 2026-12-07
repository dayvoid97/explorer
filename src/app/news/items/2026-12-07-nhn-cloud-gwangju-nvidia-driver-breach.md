---
date: '12/07/2026'
headline: 'Hackers Breach South Korea''s National AI Data Center Through Nvidia GPU Driver Flaw'
dek: 'NHN Cloud confirmed on December 6 that attackers exploited a vulnerability in Nvidia GPU drivers to breach the National AI Data Center in Gwangju, reaching the hypervisor layer of a government AI cluster running more than 1,000 Nvidia H100s for about 200 institutions. No personal data leak has been confirmed, and Nvidia has not commented.'
tags:
  - Nvidia
  - Cybersecurity
  - South Korea
  - Data Centers
  - NHN Cloud
image: '/news/nhn-cloud-gwangju-nvidia-driver-breach.jpg'
sources:
  - name: 'MoneyToday — NHN Clouds Gwangju data center hacked, personal data leak not yet confirmed (Dec 7, 2026)'
    url: 'https://www.mt.co.kr/en/tech/2026/12/07/2026120708343543767'
  - name: 'The Elec — NHN Affiliates Hit by Series of Cyberattacks, Latest Targets National AI Data Center (Dec 7, 2026)'
    url: 'https://www.thelec.net/news/articleView.html?idxno=16230'
  - name: 'Cyber Security News — Hackers Exploit NVIDIA GPU Flaw to Breach South Koreas AI Data Center (Dec 7, 2026)'
    url: 'https://cybersecuritynews.com/nvidia-gpu-flaw-korea-data-center/'
  - name: 'Longbridge — Security Vulnerability Exposed in NVIDIA GPUs, via etnews and Herald Business (Dec 7, 2026)'
    url: 'https://longbridge.com/en/news/307909622'
  - name: 'BigGo Finance — NHN Cloud Gwangju Region Breached via GPU Vulnerability (Dec 7, 2026)'
    url: 'https://finance.biggo.com/news/7b6994cc-5096-414d-be3e-89a06adb19e9'
  - name: 'Stocktwits — NVDA Slips After South Korean Cloud Hack Linked To GPU Flaw (Dec 7, 2026)'
    url: 'https://stocktwits.com/news-articles/markets/equity/nvda-slips-after-south-korean-cloud-hack-linked-to-gpu-flaw-ceo-jensen-huang-faces-another-congressional-hearing/cN5WJWgR9to'
  - name: 'National Vulnerability Database (NIST) — CVE-2026-47597 record, published by Nvidia as CNA (Sep 30, 2026)'
    url: 'https://nvd.nist.gov/vuln/detail/CVE-2026-47597'
  - name: 'DIYLabHub — NVIDIA CVE-2026-47597: GPU container to host root, fixed drivers (Dec 2026)'
    url: 'https://diylabhub.com/the-latest/nvidia-driver-gpu-container-escape-cve-2026-47597/'
  - name: 'CuriousLM — Nvidia GPU Driver Flaw CVE-2026-47597 Lets One Pod Root the Whole Host (Dec 2026)'
    url: 'https://curiouslm.com/blog/nvidia-gpu-driver-cve-2026-47597-container-escape-host-root'
---

Hackers broke into South Korea's National AI Data Center in Gwangju by exploiting a vulnerability in Nvidia GPU drivers, operator NHN Cloud confirmed on December 6 — reaching the hypervisor layer of a government AI cluster running more than 1,000 Nvidia H100s for about 200 institutions. No personal data leak has been confirmed, and Nvidia has not commented.

- **What happened (NHN Cloud, Dec 6 notice):** the first intrusion attempt came at about 5:25 a.m. KST on November 29. The attacker exploited "a vulnerability in certain NVIDIA GPU drivers" to enter a container environment, installed malware, and reached the hypervisor layer — the software that keeps customer virtual machines apart. Some customer virtual servers on the compromised hypervisor then communicated with external systems, so customer service content was exposed. NHN detected the breach on December 5 — seven days inside — disclosed it December 6, and reported it to KISA, Korea's internet security agency.
- **The scale:** the Gwangju facility is South Korea's National AI Data Center, a government AI cluster (Science Ministry and Gwangju city) that NHN Cloud has run since October 2023, serving about 200 institutions on more than 1,000 Nvidia H100s, with B300s added in August 2026.
- **What NHN did:** blocked the two attacker IPs it published (84.32.70.155 and 66.165.226.43), suspended the compromised operations-management API, isolated relay nodes, revoked credentials, applied security patches, and opened a customer claims center. Affected customers are being notified individually.
- **The hinge — which flaw?** NHN Cloud has declined to say which vulnerability it was, or whether its drivers were patched, citing the ongoing investigation (The Elec). But there is a named flaw whose published profile matches this attack exactly: CVE-2026-47597, a use-after-free in Nvidia's open GPU kernel modules that lets an ordinary GPU container escape to host root. It was reported to Nvidia in June 2026 (a Pwn2Own finding, demonstrated at DEF CON), and Nvidia patched it in its September 2026 driver bulletin. On December 2 — three days after the Gwangju intrusion began — security firm Stealthium published a step-by-step rebuild of the escape. If the vector was this CVE, Gwangju is an operator patch-management failure, not an Nvidia zero-day. If it was a different, unnamed flaw, it is an open Nvidia problem. Nobody has confirmed which; FG carries the CVE as a profile match, not an identification.
- **The market read:** Nvidia shares slipped about 2 percent in overnight Sunday trading on the headline (Stocktwits). FG is not pinning Monday's wider Nvidia slide on this story alone — the move also carries the Citi target cut and the 10-Q filing clock.
- **Why it matters here:** a live, real-world exploit of an Nvidia driver flaw at a national AI data center, landing the same weekend as FG's Fleet Intelligence dossier — and three days before Jensen Huang's classified House Intelligence hearing on Thursday, December 10.

*Also this morning:* [Fleet Intelligence: what it is, and whether it can stop smuggling](/fleet-intelligence) — the dossier this incident tests in the real world. And the Monday pre-market brief, which first flagged this story as a single unconfirmed report: [Nvidia Falls Again in Premarket as Fed Week Opens and OpenAI Revenue Stalls at $50B](/news/2026-12-07-pre-market-nvidia-openai-fomc-week)

## Sources

NHN Cloud's December 6 notice (primary source, quoted across the Korean press); Yonhap; Chosun Biz; ETNews; MoneyToday; The Elec; Korea JoongAng Daily; Cyber Security News; Nvidia's September 2026 GPU Display Driver security bulletin; the ZDI advisory on CVE-2026-47597; Stealthium, "One Condition Short," December 2, 2026. Full links in the citations box above.

What we have not verified: no Reuters, AP or Bloomberg pickup as of midday Monday — Western coverage is trade press only. Nvidia has not commented. The CVE identity and NHN Cloud's patch state are undisclosed. Exfiltration is not confirmed (external communications are). No attribution has been made, and the number of affected customers is undisclosed. One low-tier report claims a first intrusion attempt on November 11 — not carried here: single-source, and contradicted by the Korean press timeline.

Disclosure: This article is written in collaboration with Muse by Meta. [Try it today](https://muse.ai/join): redeem my code **5PLTO0** in Settings within 48 hours of joining and we'll both get 1 billion Muse tokens.
