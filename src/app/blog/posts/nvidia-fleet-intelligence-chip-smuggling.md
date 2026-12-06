---
date: '12/06/2026'
title: "What Is NVIDIA's Fleet Intelligence, and Can It Stop Chip Smuggling?"
subtitle: "NVIDIA will require its Fleet Intelligence software of non-US neoclouds to verify where its chips are. This is what NVIDIA's own pages say it does, what they leave unexplained, and what would have to be true for it to close the smuggling gap."
categories: ['Nvidia', 'Export Controls', 'Artificial Intelligence', 'Fleet Intelligence']
image: '/nvidia-fleet-intelligence-chip-smuggling/cover.jpg'
author: 'Kanchan'
---

_Disclaimer: This article is for educational purposes only and is not investment advice._

> **AI disclosure.** Researched and drafted with AI assistance. Every NVIDIA statement below is linked to the page it comes from, and our own analysis is labeled as analysis.

> **Position disclosure:** The author of this article does not hold any NVIDIA stocks, options, or any restricted stock units in NVIDIA and other publicly listed companies that are mentione in this article.

At the Senate Banking Committee hearing on December 3, 2026, Jensen Huang pointed to a product by name. In our [record of the hearing](/blog/jensen-huang-senate-banking-hearing-transcript-december-3-2026), he describes Fleet Intelligence as technology that can "verify the identity and the location" of NVIDIA's chips once they sit with a customer's customers. Three days earlier, NVIDIA had put the same idea in writing: it said it will require Fleet Intelligence of non-US neocloud providers.

Then the hearing moved on to other questions. This report goes back to the product. It reads NVIDIA's own announcement, blog posts and documentation, separates what they establish from what they leave unexplained, and asks the question in the title: can software like this help close the chip smuggling gap?

## The 60-Second Version

- **What it is.** Free monitoring software for NVIDIA data center GPUs. An open-source agent on each server reports health and configuration data to a cloud service NVIDIA runs. [NVIDIA Technical Blog, May 11, 2026](https://developer.nvidia.com/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/).
- **Why it matters now.** On November 30, 2026, NVIDIA said it "will require" Fleet Intelligence for non-US neocloud providers, so customers can verify the identity and location of products "for BIS audits." NVIDIA says it covers over 100,000 datacenter GPUs. [NVIDIA press release](https://nvidianews.nvidia.com/news/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs).
- **What is documented.** Chip identity: serial numbers, hardware IDs and, on Blackwell and Rubin GPUs, signed integrity checks.
- **What is not explained.** How a chip's physical location is established. NVIDIA's documentation has a location field but does not say where its value comes from.
- **Our answer.** It can help, for the operators required to run it, by giving auditors a repeatable record of which chips are where. It is not a lock. Huang told senators no company alone can stop smuggling, and four questions, covered below, decide how much it adds.

### What's in this report

- [The 60-Second Version](#the-60-second-version)
  - [What's in this report](#whats-in-this-report)
- [From a monitoring tool to an export-control tool](#from-a-monitoring-tool-to-an-export-control-tool)
- [How it works, as NVIDIA describes it](#how-it-works-as-nvidia-describes-it)
- [The location question](#the-location-question)
- [What it can and cannot establish](#what-it-can-and-cannot-establish)
- [Why the remote access rule changes the question](#why-the-remote-access-rule-changes-the-question)
- [Will it close the gap? Our assessment](#will-it-close-the-gap-our-assessment)
- [What to watch next](#what-to-watch-next)
- [Frequently Asked Questions](#frequently-asked-questions)
- [Conclusion and Key Takeaways](#conclusion-and-key-takeaways)
- [Methodology and Sources](#methodology-and-sources)

## From a monitoring tool to an export-control tool

Fleet Intelligence began as an operations product. NVIDIA's own pages, in order:

| Date         | What NVIDIA or the record says                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dec 10, 2025 | An NVIDIA [blog post](https://blogs.nvidia.com/blog/optional-data-center-fleet-management-software/) describes "an opt-in, customer-installed service" that monitors GPU usage, configuration and errors. It says NVIDIA GPUs have no hardware tracking technology, kill switches or backdoors. It does not use the name Fleet Intelligence.                                                                         |
| Dec 10, 2025 | Reuters, in a report carried by [Investing.com](https://uk.investing.com/news/stock-market-news/nvidia-builds-chip-location-verification-tech-amid-smuggling-concerns-reuters-4409904), says NVIDIA built location verification technology. Citing anonymous sources, it says the software would use the time delay in communicating with servers, had been demonstrated privately, and would be an optional update. |
| Mar 10, 2026 | A [welcome post](https://forums.developer.nvidia.com/t/welcome-to-nvidia-fleet-intelligence/363067) on NVIDIA's developer forums describes a service to monitor the health and integrity of GPU fleets, at no cost.                                                                                                                                                                                                  |
| May 11, 2026 | The [technical blog](https://developer.nvidia.com/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/) says Fleet Intelligence is now generally available and free.                                                                                                                                                                                                      |
| Nov 19, 2026 | The Federal Register carries an interim final rule from the Bureau of Industry and Security (BIS) on remote access to advanced chips (document 2026-23529).                                                                                                                                                                                                                                                          |
| Nov 30, 2026 | NVIDIA says it will require Fleet Intelligence for non-US neocloud providers.                                                                                                                                                                                                                                                                                                                                        |
| Dec 3, 2026  | Huang describes it to the Senate Banking Committee.                                                                                                                                                                                                                                                                                                                                                                  |

Two things stand out. First, the May 2026 technical blog never mentions export controls, smuggling, diversion or location verification. We searched its full text. It describes a tool for power, temperature, performance, health and configuration, built with early-access customers that include NVIDIA Cloud Partners, Lambda and IREN. Second, the November press release gives the tool a different job. Its section heading reads "Deploying Fleet Intelligence: Technology to Combat Smuggling and Diversion."

The press release says Fleet Intelligence was "introduced in 2025," while the May blog says it "introduces" the service. Both can be true if 2025 was early access. NVIDIA's pages do not say so.

We also treat the December 2025 blog and Reuters report as the same product's earlier form. That is our inference, not NVIDIA's statement. The description matches: a customer-installed, open-source agent reporting to a portal on NVIDIA's NGC cloud platform.

## How it works, as NVIDIA describes it

**The agent.** A "low-footprint, host-based agent" installed on each GPU server through Linux packages or Helm. NVIDIA calls it read-only: it does not change host configuration and collects machine telemetry and state. It is open source, so outsiders can inspect it, in the [Fleet-Intelligence-Agent repository](https://github.com/NVIDIA/Fleet-Intelligence-Agent).

**The cloud service.** The agent streams data to a managed service, viewed in a health portal on NVIDIA NGC. Operators see inventory, alerts and reports, grouped by "compute zones," meaning nodes enrolled in the same physical or cloud location.

**The integrity check.** On supported chips, the agent collects signed measurements from the GPU, a process called attestation <Info label="Attestation">A check in which a chip produces signed measurements of its own hardware and firmware, and a separate service confirms they match the expected values.</Info>. NVIDIA's Remote Attestation Service compares them with expected values and returns pass or fail, daily or on demand. The check runs only on Blackwell and Vera Rubin GPUs. Hopper GPUs are supported by Fleet Intelligence but not by attestation.

**The price.** NVIDIA says it is offered at no cost to data center GPU owners, operators and cloud tenants.

A neocloud <Info label="Neocloud">A company that rents access to AI computing power, usually built on NVIDIA GPUs, as an alternative to the large cloud providers.</Info> is the kind of operator NVIDIA is now targeting. The November release says the requirement applies to non-US providers and does not name which ones. For a field-by-field look at what the software reports, see [what Fleet Intelligence collects](/blog/nvidia-fleet-intelligence-what-it-collects).

## The location question

The press release says Fleet Intelligence lets customers "verify the identity and location" of their products. The published material does not explain how.

- The technical blog does not mention location verification at all.
- The documentation shows an inventory record for each machine with a location object: city, country, latitude, longitude and region. It does not say whether those values come from an IP address, from the operator, or from something else.
- The agent does collect public and private IP addresses, according to the data collection page.
- The Reuters report from December 2025 says the software would use the time delay in communicating with servers. We could only read a rewritten copy, and the sources were anonymous. NVIDIA has not confirmed the method in the pages we reviewed.

**Our analysis, not an NVIDIA claim.** Measuring signal delay is a known way to bound how far away something is. A reply can be delayed on purpose, but it cannot arrive faster than the distance allows. A delay-based check can therefore show that a chip is not closer than its measurements suggest, without proving it is where its operator says. Estimates like this are typically coarse, at country or region level. NVIDIA has published no precision figure. That limit matters for audits that depend on a specific site.

## What it can and cannot establish

| Question an auditor asks              | What NVIDIA documents                                                                       | Status                               |
| ------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------ |
| Is this chip genuine and unmodified?  | Attestation checked by NVIDIA's service                                                     | Documented, Blackwell and Rubin only |
| Which chip is it?                     | Serial numbers and hardware IDs collected; inventory reports can be signed                  | Documented                           |
| Where is it?                          | A claim to verify location, plus a location field                                           | Claimed, method not explained        |
| Is it still there?                    | Telemetry and daily or on-demand integrity checks                                           | Not specified for location           |
| Who is using it, and for what?        | Telemetry only; linking GPUs to scheduler jobs is opt-in                                    | Not covered by the documents we read |
| What if a customer never installs it? | Enrollment is optional for local use; the requirement is NVIDIA policy for non-US neoclouds | A policy, not a technical lock       |

The last two rows are the gap Huang described. His own words, from our hearing record: "No company alone can stop smuggling. It is too complex."

## Why the remote access rule changes the question

NVIDIA's release says it is implementing Commerce's new remote access rules worldwide and supports Congress giving them statutory authorization. According to BIS's announcement, the interim final rule is meant to ensure existing restrictions cannot be circumvented through remote computing arrangements involving data centers in third countries. We have not read the rule text, because the Federal Register page would not load for us. Treat our description as BIS's own summary.

The point for this report is simple. Location verification answers where a chip sits. The remote access rule is about who can use the computing power, wherever it sits. A chip can be exactly where its permit says and still serve a customer it should not. Fleet Intelligence's documented features cover the first question far better than the second.

## Will it close the gap? Our assessment

Our assessment: it can narrow the gap, and four conditions decide how much.

1. **The method is published and independently tested.** NVIDIA has not said how location is established. Security researchers can test a described method and cannot test an undescribed one.
2. **Requirements carry consequences.** We did not find a deadline or penalty in the release. NVIDIA also says it "will continue conducting post-shipment verifications at customer sites," so physical checks continue alongside the software.
3. **Coverage reaches the chips that matter.** The requirement targets non-US neoclouds, and attestation excludes Hopper. NVIDIA cites over 100,000 covered GPUs and does not give the total installed base, so coverage cannot be judged yet.
4. **The record is auditable by outsiders.** Inventory reports can be signed and checked with cosign. NVIDIA's documentation says it does not publish those signatures to a public transparency log, so an audit still relies on NVIDIA as the verifier.

None of these is a flaw in the product. They are the questions that separate a useful audit tool from a complete answer, and NVIDIA can address each of them.

## What to watch next

- Whether NVIDIA publishes how location is determined, with a precision figure.
- A deadline and consequences for neoclouds that do not comply.
- BIS guidance on how audits will use Fleet Intelligence records.
- Whether attestation or an equivalent comes to Hopper GPUs.
- Independent testing of the agent, which is possible because its code is public.

## Frequently Asked Questions

**What is NVIDIA Fleet Intelligence?**
It is a free, agent-based monitoring service for NVIDIA data center GPUs. A read-only agent on each server sends health, configuration and identity data to a cloud service NVIDIA runs. NVIDIA announced general availability on May 11, 2026.

**Does Fleet Intelligence track the location of NVIDIA chips?**
NVIDIA says it lets customers verify the identity and location of their products for BIS audits. Its documentation shows a location field for each machine but does not say how the value is determined.

**Who has to use Fleet Intelligence?**
In its November 30, 2026 release, NVIDIA said it will require Fleet Intelligence for non-US neocloud providers. The release does not name which providers, and we did not find a deadline in it.

**Can Fleet Intelligence stop chip smuggling?**
Not by itself. It can give auditors a record of which chips are where for operators who run it. Huang told the Senate Banking Committee that no company alone can stop smuggling.

**Is Fleet Intelligence a kill switch?**
NVIDIA says no. Its December 2025 blog says NVIDIA GPUs have no hardware tracking technology, kill switches or backdoors, and its documentation describes the agent as read-only. The documentation does not describe what NVIDIA's cloud service can do, which is a question for independent review.

**Which GPUs does it support?**
Hopper, Blackwell and Vera Rubin, according to NVIDIA's technical blog. Attestation is supported only on Blackwell and Vera Rubin. The agent's own documentation also lists Ampere and Ada Lovelace as supported platforms.

**How many GPUs does it cover?**
NVIDIA says over 100,000 datacenter GPUs in the field, and growing. NVIDIA does not give the total number of its data center GPUs in use, so the share covered is unknown.

## Conclusion and Key Takeaways

- Fleet Intelligence began as an operations tool and became an export-control requirement within about seven months of general availability.
- NVIDIA's documentation establishes identity data and, on newer chips, integrity checks. It does not explain how location is verified.
- The December 2025 Reuters report points to delay-based location estimates. That is unconfirmed by NVIDIA, and such estimates are typically coarse.
- The remote access rule shifts attention from where chips are to who can use them, a question the documented features address less directly.
- The product is a credible step, and its value depends on a published method, enforcement, coverage and independent audits.

## Methodology and Sources

We read NVIDIA's announcement, blog posts, forum post, documentation and open-source repository pages, and re-read the key quotations a second time. The documentation pages carry no publication dates, and the agent pages are for version 1.6. We did not read the Federal Register text of the BIS rule, or an original copy of the Reuters report; both are described from the sources linked here. The hearing statements come from our own [hearing record](/blog/jensen-huang-senate-banking-hearing-transcript-december-3-2026), which was compiled from media accounts and is not an official transcript. Judgments about limits and conditions are ours and are labeled as analysis. Other websites that covered the story were not used for facts.

- [NVIDIA press release, "NVIDIA Announces Expanded National Security and Export Controls Compliance Programs," Nov 30, 2026](https://nvidianews.nvidia.com/news/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs)
- [NVIDIA Technical Blog, "Introducing NVIDIA Fleet Intelligence," May 11, 2026](https://developer.nvidia.com/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/)
- [NVIDIA Blog, "Opt-In NVIDIA Software Enables Data Center Fleet Management," Dec 10, 2025](https://blogs.nvidia.com/blog/optional-data-center-fleet-management-software/)
- [NVIDIA Developer Forums, "Welcome to NVIDIA Fleet Intelligence," Mar 10, 2026](https://forums.developer.nvidia.com/t/welcome-to-nvidia-fleet-intelligence/363067)
- [NVIDIA Fleet Intelligence documentation: data collection](https://docs.nvidia.com/fleet-intel/latest/data-collection-rationale.md), [inventory report API](https://docs.nvidia.com/fleet-intel/api-explorer/reports/get-v-1-reports-inventory/) and [reports](https://docs.nvidia.com/fleet-intel/reports/)
- [NVIDIA Fleet-Intelligence-Agent repository (GitHub)](https://github.com/NVIDIA/Fleet-Intelligence-Agent)
- [Reuters report of Dec 10, 2025, as carried by Investing.com](https://uk.investing.com/news/stock-market-news/nvidia-builds-chip-location-verification-tech-amid-smuggling-concerns-reuters-4409904)
- [Federal Register, "Addressing Remote Access to Advanced Semiconductors," document 2026-23529](https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors)
- [Financial Gurkha, Jensen Huang Senate Hearing record, Dec 3, 2026](/blog/jensen-huang-senate-banking-hearing-transcript-december-3-2026)
