---
date: '12/05/2026'
title: "What NVIDIA's Fleet Intelligence Software Collects, Field by Field"
subtitle: "NVIDIA's documentation lists what the Fleet Intelligence agent reports about each server and GPU, from serial numbers and IP addresses to a location record. This is that list, what it can support in an audit, and what the pages leave out."
categories: ['Nvidia', 'Export Controls', 'Artificial Intelligence', 'Fleet Intelligence']
image: '/nvidia-fleet-intelligence-what-it-collects/cover.jpg'
author: 'Kanchan'
---

_Disclaimer: This article is for educational purposes only and is not investment advice._

> **AI disclosure.** Researched and drafted with AI assistance. Every field below comes from NVIDIA's public documentation, linked in the sources, and our own analysis is labeled as analysis.

> **Position disclosure:** The author of this article does not hold any NVIDIA stocks, options, or any restricted stock units in NVIDIA and other publicly listed companies that are mentione in this article.

When NVIDIA says Fleet Intelligence can verify the identity and location of its chips, the claim rests on data the software gathers. NVIDIA publishes that list. This report walks through it, so readers can judge what an audit could be built on. The wider story, and the smuggling question, is in our main report: [What Is NVIDIA's Fleet Intelligence, and Can It Stop Chip Smuggling?](/blog/nvidia-fleet-intelligence-chip-smuggling)

## The 60-Second Version

- **Identity data is extensive.** Per machine and per GPU, the agent reports hardware identifiers including GPU serial numbers, unique IDs, disk serial numbers and network hardware addresses.
- **Location is a field, with no stated source.** The inventory record has a location object with city, country, latitude and longitude. The documentation does not say how it is filled in.
- **The agent is described as read-only.** It collects and reports. NVIDIA's documentation does not describe what the cloud service can do.
- **Some parts are optional.** Linking GPUs to scheduler jobs is opt-in, and sending data to NVIDIA's backend requires enrollment, which is optional for local use.
- **Gaps remain.** The pages we read give no data retention period, no statement on who at NVIDIA can see customer data, and no publication dates.

### What's in this report

- [The 60-Second Version](#the-60-second-version)
  - [What's in this report](#whats-in-this-report)
- [What the agent reports about each machine](#what-the-agent-reports-about-each-machine)
- [The telemetry stream](#the-telemetry-stream)
- [The out-of-band collector](#the-out-of-band-collector)
- [Identity, enrollment and reports](#identity-enrollment-and-reports)
- [What is optional](#what-is-optional)
- [What the documentation does not say](#what-the-documentation-does-not-say)
- [Frequently Asked Questions](#frequently-asked-questions)
- [Conclusion and Key Takeaways](#conclusion-and-key-takeaways)
- [Methodology and Sources](#methodology-and-sources)

## What the agent reports about each machine

NVIDIA's [data collection page](https://docs.nvidia.com/fleet-intel/latest/data-collection-rationale.md) lists machine information the agent gathers "once per machine, or when it changes."

| Group   | Fields listed                                                                                                                                     |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Host    | Node ID, hostname, kernel version, operating system, last boot time, persistent machine ID, agent version, CPU model and core count, total memory |
| Network | Primary private IP address, public IP address, and the name, IP address and MAC address of each network interface                                 |
| GPU     | Product name, architecture, memory size, per-GPU unique ID, bus ID, board ID, per-GPU serial number, VBIOS, driver and CUDA versions              |
| Storage | Device names, file system, mount point, size, disk serial number, vendor, model, revision and partition IDs                                       |

For an audit, the useful items are the ones that identify hardware: GPU serial numbers and unique IDs, board IDs and hardware addresses. They let an auditor match a record to a physical chip.

## The telemetry stream

On top of that inventory, the agent sends a recurring stream of about 100 metrics from NVIDIA's DCGM monitoring tool. They cover clock speeds, temperatures, power draw, memory use, error counts and the health of the NVLink and PCIe connections between chips. This is the operations data NVIDIA's May 2026 [technical blog](https://developer.nvidia.com/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/) describes, and it is how the service shows whether each GPU is up and behaving.

On Blackwell and Vera Rubin GPUs, the agent also collects signed measurements for integrity checks, run daily or on demand. NVIDIA says attestation is not supported on Hopper.

## The out-of-band collector

A second collector reads the server's baseboard management controller, the small separate computer that manages the machine's hardware, using a standard interface called Redfish. According to NVIDIA's [out-of-band page](https://docs.nvidia.com/fleet-intel/latest/oob-data-collection-rationale.md), it reports sensor readings, power supply and drive data, firmware inventory and management logs. Its labels include the controller's IP and MAC address, and a machine ID that matches the one the main agent reports. That lets the service join the two views of one server.

## Identity, enrollment and reports

**Identity.** The agent is identified by a persisted ID, drawn from the server's hardware identifier or generated if none exists. The [agent README](https://github.com/NVIDIA/Fleet-Intelligence-Agent) says the node's identity and enrollment credentials live in a local state file. Deleting that directory removes them, and the agent "may then generate a new node identity," which can create a separate record for the same physical machine. The inventory record also carries hardware identifiers, such as GPU IDs, that are independent of that file.

**Location.** The [inventory report API](https://docs.nvidia.com/fleet-intel/api-explorer/reports/get-v-1-reports-inventory/) gives each node a location object: city, country, latitude, longitude and region. The documentation does not say how the values are derived, and the data collection page does not list location as something the agent gathers.

**Reports.** The [reports page](https://docs.nvidia.com/fleet-intel/reports/) lists an inventory report, an error report and a security vulnerability report. Inventory reports can be signed and verified with the cosign tool. NVIDIA's documentation says it does not publish those signatures to a public transparency log.

**Sharing.** Operators can share data with another NGC organization, such as a cloud provider, through a cross-organization setting. A "Cloud Provider" role gives the provider "slightly more hardware details."

## What is optional

- **Enrollment.** Sending data to the Fleet Intelligence backend requires enrollment. The documentation says enrollment is optional for local scans and offline file collection.
- **Workload attribution.** Tying GPU data to Slurm scheduler jobs is described as opt-in.
- **Alerts.** Email, Slack and other alerts are opt-in, per NVIDIA's technical blog.

**Our analysis.** For an operator that NVIDIA requires to run Fleet Intelligence, enrollment is the step that matters. The software's own documentation treats it as optional, so the requirement comes from NVIDIA's policy and not from the software.

## What the documentation does not say

- How the location values are determined.
- How long data is kept. The API index lists retention endpoints, but we found no stated period.
- Which NVIDIA staff or systems can see customer data.
- Whether the agent works without internet access. File export is described, but air-gapped use is not.
- Publication dates for the documentation. The agent pages are for version 1.6.
- What the cloud service itself can and cannot do. The read-only statement describes the agent.

## Frequently Asked Questions

**What data does NVIDIA's Fleet Intelligence agent collect?**
Per NVIDIA's documentation: host details, IP and MAC addresses, GPU serial numbers and unique IDs, storage details, and about 100 recurring GPU and system metrics. An optional second collector reads server management data.

**Does Fleet Intelligence collect location data?**
The inventory report has a location object with city, country, latitude and longitude. NVIDIA's documentation does not say how it is filled in, and the data collection page does not list location as an agent-collected field.

**Does Fleet Intelligence collect GPU serial numbers?**
Yes. The data collection page lists a serial number for each GPU, and the inventory report includes serial numbers and GPU IDs.

**Is Fleet Intelligence open source?**
The agent is, under the Apache 2.0 license. NVIDIA's documentation does not say the cloud service behind it is.

**Can the agent change settings on a server?**
NVIDIA describes the agent as read-only, with no system modifications. The documentation does not address what the cloud service can do.

**Do operators have to turn it on?**
For most customers, installation is voluntary. NVIDIA said on November 30, 2026 that it will require Fleet Intelligence of non-US neocloud providers.

## Conclusion and Key Takeaways

- The documented data is rich in hardware identity: serial numbers, unique IDs and hardware addresses.
- Location appears as a record field, and its source is not documented.
- The agent is described as read-only, and enrollment, the step that sends data to NVIDIA, is optional in the software.
- Retention, internal access and the cloud service's own capabilities are not covered in the pages we read.

## Methodology and Sources

We read NVIDIA's public documentation pages and the agent's repository page, and checked the claims in this report a second time. The documentation pages carry no publication dates, and the agent pages are for version 1.6. Where we draw a conclusion beyond the text, we label it as analysis. We did not install or test the software.

- [Fleet Intelligence documentation: in-band data collection](https://docs.nvidia.com/fleet-intel/latest/data-collection-rationale.md)
- [Fleet Intelligence documentation: out-of-band data collection](https://docs.nvidia.com/fleet-intel/latest/oob-data-collection-rationale.md)
- [Fleet Intelligence documentation: inventory report API](https://docs.nvidia.com/fleet-intel/api-explorer/reports/get-v-1-reports-inventory/)
- [Fleet Intelligence documentation: reports](https://docs.nvidia.com/fleet-intel/reports/)
- [Fleet Intelligence documentation: sharing data across organizations](https://docs.nvidia.com/fleet-intel/latest/cross-org-data.md)
- [NVIDIA Fleet-Intelligence-Agent repository (GitHub)](https://github.com/NVIDIA/Fleet-Intelligence-Agent)
- [NVIDIA Technical Blog, "Introducing NVIDIA Fleet Intelligence," May 11, 2026](https://developer.nvidia.com/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/)
- [NVIDIA press release, Nov 30, 2026](https://nvidianews.nvidia.com/news/nvidia-announces-expanded-national-security-and-export-controls-compliance-programs)
