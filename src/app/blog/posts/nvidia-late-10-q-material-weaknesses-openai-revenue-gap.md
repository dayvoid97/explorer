---
date: '12/06/2026'
title: "Material Weakness: Nvidia's Late Filing and OpenAI's Revenue Gap"
subtitle: "Nvidia told the SEC its internal controls failed at the top, and a report put OpenAI's revenue about 20% below its own target, both on Friday, December 4. The AI trade is now being asked whether the numbers can be trusted."
categories:
  [
    'Nvidia',
    'NVDA',
    'Corporate Governance',
    'Accounting',
    'OpenAI',
    'Artificial Intelligence',
    'AI Trade',
    'Tail Risk',
    'Value at Risk',
    'Quantitative Research',
    'SSRN',
    'Signals',
    'wall street',
  ]
image: '/nvidia-late-10-q-material-weaknesses-openai-revenue-gap/fig1_week_vs_friday.png'
author: 'Niraj Neupane'
---

![Nvidia CEO Jensen Huang is sworn in before a Senate hearing in Washington on December 3](/nvidia-late-10-q-material-weaknesses-openai-revenue-gap/hero_jensen_huang_senate_hearing.jpg)

_MARKETS · GOVERNANCE · ACCOUNTING · AI · MODEL RISK · NEW RESEARCH_

**By Niraj Neupane, CA (ICAI)**
_Quantitative Researcher, Korvane · Financial Economist, Calderyn Institute · Founder, Wall Street Feed_

_Disclaimer: This article is for educational purposes only and is not investment advice._

On Friday, the most important company in the AI economy told the SEC it could not file its quarterly report on time and that its internal controls had failed at the top. On the same day, a report said OpenAI's revenue was running about 20% below its own target. The market had stopped asking how fast AI is growing. It started asking whether the numbers can be trusted, and whether the money is really there.

## The 60-Second Version

|            |                                                                           |
| ---------- | ------------------------------------------------------------------------- |
| **−0.01%** | S&P 500 for the week, to 7,297.07: flat                                   |
| **−1.47%** | S&P 500 on Friday alone, as AI stocks sold off                            |
| **−7.81%** | Nvidia on Friday, to $138.81; about $283 billion of market value lost     |
| **−43%**   | Nvidia below its 52-week high of $243.37                                  |
| **3**      | Material weaknesses in Nvidia's internal control over financial reporting |
| **2006**   | The last time Nvidia missed a quarterly filing deadline                   |
| **≈ 20%**  | OpenAI's reported revenue shortfall against its internal Q4 target        |
| **−6,000** | November payrolls, against a forecast of about +86,000                    |

- **What happened.** Nvidia filed a Form 12b-25 (NT 10-Q) on December 4, disclosing three material weaknesses in internal control, all tied to senior management. It also said earlier conclusions that its controls were effective, including its auditor PwC's opinion, "should no longer be relied upon." The same day, The Wall Street Journal reported that OpenAI's annualized revenue had stalled at about $50 billion.
- **What it means.** The two biggest risks to the AI trade are no longer valuation and rates. They are **trust in reported numbers** at the supplier, and **revenue reality** at the customer. Both surfaced on the same Friday.
- **What the research says.** Nvidia's controls had been certified effective in its annual report and two quarterly reports. They were found deficient only once the company came under stress. That is the same pattern my research documents in risk models: validation that passes on average and fails in the regime that matters. My new paper, [**Taming the Tail**](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7738181), now on SSRN, shows how to calibrate for that.

### What's in this report

- [The 60-Second Version](#the-60-second-version)
  - [What's in this report](#whats-in-this-report)
- [1. A flat week that hid a sharp Friday](#1-a-flat-week-that-hid-a-sharp-friday)
- [2. The filing: what Nvidia actually told the SEC](#2-the-filing-what-nvidia-actually-told-the-sec)
  - [2.1 An expanded board investigation](#21-an-expanded-board-investigation)
  - [2.2 Three material weaknesses](#22-three-material-weaknesses)
  - [2.3 Non-reliance on earlier conclusions](#23-non-reliance-on-earlier-conclusions)
  - [2.4 Two further reviews](#24-two-further-reviews)
  - [2.5 What the filing does _not_ say](#25-what-the-filing-does-not-say)
- [3. Why a "material weakness" matters: an accountant's reading](#3-why-a-material-weakness-matters-an-accountants-reading)
  - [3.1 What a material weakness is](#31-what-a-material-weakness-is)
  - [3.2 Why these three are unusually serious](#32-why-these-three-are-unusually-serious)
  - [3.3 Why the certifications matter](#33-why-the-certifications-matter)
  - [3.4 What happens next](#34-what-happens-next)
- [4. The demand signal: OpenAI's revenue gap](#4-the-demand-signal-openais-revenue-gap)
- [5. Growth is not the question any more](#5-growth-is-not-the-question-any-more)
- [6. The macro backdrop: a weak jobs report before a rate hike](#6-the-macro-backdrop-a-weak-jobs-report-before-a-rate-hike)
- [7. What the research says: controls and models fail the same way](#7-what-the-research-says-controls-and-models-fail-the-same-way)
  - [7.1 Passing validation on average, failing in stress](#71-passing-validation-on-average-failing-in-stress)
  - [7.2 New on SSRN: Taming the Tail](#72-new-on-ssrn-taming-the-tail)
  - [7.3 The strong models fail too](#73-the-strong-models-fail-too)
  - [7.4 A good average can hide a bad regime](#74-a-good-average-can-hide-a-bad-regime)
- [8. The case against my reading](#8-the-case-against-my-reading)
- [9. What to watch](#9-what-to-watch)
- [Frequently Asked Questions](#frequently-asked-questions)
- [Conclusion and Key Takeaways](#conclusion-and-key-takeaways)
  - [Your take](#your-take)
- [Methodology and Sources](#methodology-and-sources)
  - [Read the research](#read-the-research)
  - [About the author](#about-the-author)

## 1. A flat week that hid a sharp Friday

![A flat week that hid a sharp Friday](/nvidia-late-10-q-material-weaknesses-openai-revenue-gap/fig1_week_vs_friday.png)

| Index            | Friday close | Friday | Week       |
| ---------------- | ------------ | ------ | ---------- |
| S&P 500          | 7,297.07     | −1.47% | **−0.01%** |
| Dow Jones        | 50,760.79    | −0.77% | −0.03%     |
| Nasdaq Composite | 24,186.78    | −2.37% | +0.24%     |
| Russell 2000     | 2,772.90     | −0.21% | **+0.82%** |
| VIX              | 21.67        | +17.4% |            |

Through Thursday, the S&P 500 was up about 1.5% for the week. Friday took all of it back. Chip stocks fell 6.4% in a single session and Nvidia fell nearly 8%.

The most revealing detail came from AP: **the S&P 500 fell 1.5% on Friday even though more stocks in the index rose than fell.** That is what a concentrated selloff looks like. A handful of AI-linked giants are now heavy enough to drag the whole index down on a day when most companies went up. Small caps, which hold little AI exposure, finished the week up 0.8%.

The index was flat. The AI trade was not.

---

## 2. The filing: what Nvidia actually told the SEC

![Four shocks in four weeks](/nvidia-late-10-q-material-weaknesses-openai-revenue-gap/fig2_nvidia_four_shocks.png)

Large companies must file their quarterly report (Form 10-Q) within 40 days of the quarter's end. Nvidia's was due Friday, December 4. Instead, the company filed **Form 12b-25**, a notice that it cannot file on time, which gives it five more calendar days, to **December 9**. It is the first time Nvidia has missed a quarterly filing deadline since September 2006.

The notice, signed by CFO Colette Kress, gives four reasons.

### 2.1 An expanded board investigation

The board's independent investigation, which began November 8 and is run by outside counsel under the independent directors' oversight, covers:

- CEO Jensen Huang's relationship with a former executive of Megaspeed International, and whether it led to any violation of U.S. export controls;
- Huang's relationships with NVIDIA employees;
- former EVP Ajay K. Puri's relationship with a former Super Micro sales leader;
- whether export-control rules were violated.

### 2.2 Three material weaknesses

| Material weakness                   | What the filing says                                                                                                  |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **1. Control environment**          | Senior management "failed to set an appropriate tone at the top"                                                      |
| **2. Reporting of relationships**   | Senior management failed to report relationships as the Code of Conduct requires                                      |
| **3. Communication and escalation** | Prior Speak Up Hotline reports involving a former executive officer "were not escalated to the appropriate personnel" |

### 2.3 Non-reliance on earlier conclusions

On December 3, after discussions with the Audit Committee, Nvidia concluded that the following **should no longer be relied upon**:

| Prior conclusion                                                                     | Period                                                                         |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Management's assessment that internal control over financial reporting was effective | As of January 25, 2026 (fiscal 2026 annual report)                             |
| PwC's audit report on internal control over financial reporting                      | Same date                                                                      |
| Disclosure-controls conclusions                                                      | Annual report, and the 10-Qs for the quarters ended April 26 and July 26, 2026 |

### 2.4 Two further reviews

Nvidia is re-evaluating **certain shipments of controlled products in Taiwan** for U.S. export compliance and any related accounting, reporting and control implications. It is also re-evaluating its **disclosures in light of recent Congressional hearings**.

### 2.5 What the filing does _not_ say

This matters as much as what it does say:

- The company states that the weaknesses **"did not result in a misstatement"** of its previously issued financial statements. **No restatement has been announced.**
- It says the weaknesses **could** lead to a material misstatement in future statements if not remediated.
- The record third-quarter results Nvidia reported on November 17 (revenue of $115.8 billion) are not being withdrawn.
- The filing does not indicate that PwC has resigned.

> **The numbers have not been called wrong. The system that is supposed to guarantee them has been called unreliable.**

---

## 3. Why a "material weakness" matters: an accountant's reading

As a Chartered Accountant, I want to explain why this disclosure deserves more attention than a typical late filing, and also why it does not, by itself, mean the financial statements are wrong.

### 3.1 What a material weakness is

Under PCAOB auditing standard AS 2201, a material weakness is _a deficiency, or a combination of deficiencies, in internal control over financial reporting, such that there is a reasonable possibility that a material misstatement of the company's annual or interim financial statements will not be prevented or detected on a timely basis._

The key word is **possibility**. A material weakness does not mean a misstatement has occurred. It means the controls that should catch one cannot be relied on to do so.

### 3.2 Why these three are unusually serious

Most material weaknesses are **process-level**: a reconciliation that was not reviewed, an IT access control that failed, a complex revenue contract booked incorrectly. They are serious but contained, and they are fixed by repairing one process.

Nvidia's three are **entity-level**, and they sit in the **control environment**, the first and foundational component of the COSO internal control framework that U.S. companies use. Every other control depends on it:

| COSO component                                                          | Role                                              | Affected here?                         |
| ----------------------------------------------------------------------- | ------------------------------------------------- | -------------------------------------- |
| **Control environment** (tone at the top, integrity, ethics, oversight) | The foundation for everything else                | **Yes: weakness 1**                    |
| Risk assessment                                                         | Identifying what could go wrong                   | Indirectly                             |
| Control activities                                                      | The specific checks and approvals                 | Not stated                             |
| **Information and communication**                                       | Getting the right information to the right people | **Yes: weaknesses 2 and 3**            |
| Monitoring                                                              | Checking that controls work over time             | **Yes: hotline reports not escalated** |

When the weakness sits at the top, it is **pervasive**: it can affect any account, because the people who sign off on the numbers are the ones whose conduct is in question. That is why the remediation is harder. You cannot fix "tone at the top" by adding a reconciliation.

### 3.3 Why the certifications matter

Every 10-Q and 10-K carries certifications under Sections 302 and 906 of the Sarbanes-Oxley Act, signed personally by the CEO and CFO, stating that the report fairly presents the company's financial condition and that disclosure controls are effective. Nvidia's 10-Qs for the April and July quarters of 2026 carried exactly those certifications, signed by Jen-Hsun Huang and Colette Kress.

The disclosure-control conclusions in those reports are now among those that "should no longer be relied upon." This is the part of the filing that changes the risk profile for investors: the issue is no longer only the conduct of individuals, but whether the company's reporting system worked as certified.

### 3.4 What happens next

| Date / step             | What to watch                                                                                                                                                           |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **December 9**          | Deadline to file the 10-Q within the extension. A 10-Q filed in time is treated as timely under Rule 12b-25.                                                            |
| If December 9 is missed | Exchange deficiency notices and questions about eligibility for shelf registration become possible (general practice, not stated in Nvidia's filing).                   |
| The 10-Q itself         | Whether it contains new disclosures on Taiwan shipments, related parties or export exposure.                                                                            |
| Remediation plan        | How and when the three weaknesses will be fixed, and who will own it.                                                                                                   |
| PwC                     | Whether the auditor's report on the 10-Q and next annual report contains an adverse opinion on internal control (expected when a material weakness exists at year end). |

---

## 4. The demand signal: OpenAI's revenue gap

![The AI trade now has to show its demand, not just its promise](/nvidia-late-10-q-material-weaknesses-openai-revenue-gap/photo_ai_trade.jpg)

_Photo: [CONFIRM CREDIT AND LICENSE BEFORE PUBLISHING]_

![The demand signal behind the selloff](/nvidia-late-10-q-material-weaknesses-openai-revenue-gap/fig3_openai_gap.png)

If the Nvidia filing raised questions about the **supply side** of the AI economy, the Wall Street Journal report raised questions about the **demand side**.

| OpenAI, as reported by the WSJ          |                                                                    |
| --------------------------------------- | ------------------------------------------------------------------ |
| Annualized revenue, end of November     | **about $50 billion**                                              |
| Change over two months                  | roughly **flat**                                                   |
| Versus internal fourth-quarter target   | **about 20% below**                                                |
| Reported cause                          | a sluggish debut for its latest model, GPT-6.2                     |
| Company response (via a source to CNBC) | broader trends "remain strong"; internal targets "may be volatile" |

_OpenAI is private; these figures are from press reports, not audited statements._

Why does a private company's revenue move public stocks? Because OpenAI sits at the center of a web of very large commitments to buy computing capacity. Oracle's roughly **$300 billion** agreement with OpenAI is reported to represent about **45% of Oracle's backlog**. Chipmakers, cloud providers and data-center operators have all built capacity on the assumption that OpenAI's revenue keeps compounding.

The reaction followed the money. SoftBank, a major OpenAI investor, fell about 7% in Tokyo. Before the U.S. open, CoreWeave, Oracle, AMD, Nvidia and Broadcom were all lower, with CoreWeave down about 7.5% and Oracle about 6% in pre-market trading.

This is **counterparty concentration risk** in its simplest form: when one customer accounts for a large share of a supplier's future revenue, the supplier's valuation becomes a bet on that customer. A 20% shortfall at the customer becomes a question about every contract that assumed it would not happen.

The report also widened a competitive gap. Rival Anthropic reportedly booked about $17 billion of revenue in the third quarter, against roughly $10 billion for OpenAI. For investors, the AI trade is no longer one bet on "AI demand." It is a set of bets on **which** customers actually generate the revenue that justifies the infrastructure.

---

## 5. Growth is not the question any more

![Growth is not the question any more](/nvidia-late-10-q-material-weaknesses-openai-revenue-gap/fig5_growth_vs_reaction.png)

Two strong earnings reports earlier in the week show how much the market's question has changed.

| Company                    | Results                                                                                                                              | Market reaction                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| **Marvell** (Q3 FY2027)    | Record revenue of **$3.155B**, up 52%; data-center revenue up 75% to $2.65B; Q4 guide $3.9B ±5%; FY2028 outlook raised to above $22B | Guidance fell short of the highest estimates                         |
| **Salesforce** (Q3 FY2027) | Revenue of **$11.6B**, up 13%, above estimates; adjusted EPS $4.14 vs about $3.45 expected; full-year midpoint raised                | Shares fell about **10%** after hours on a Q4 guide of 8%–10% growth |

Both companies grew. Salesforce beat on revenue and earnings and raised its annual outlook. Its stock still fell 10%, because the next quarter's growth rate slowed.

This is the same pattern that has defined the past five weeks: **good results are being sold.** The market is no longer paying for growth on its own. It is asking three harder questions:

1. **Is the revenue real and durable?** (OpenAI)
2. **Are the reported numbers reliable?** (Nvidia)
3. **Is growth accelerating or slowing at the margin?** (Salesforce)

---

## 6. The macro backdrop: a weak jobs report before a rate hike

![Hiring stalls days before an expected rate hike](/nvidia-late-10-q-material-weaknesses-openai-revenue-gap/fig4_jobs.png)

| November jobs report               |                                                                           |
| ---------------------------------- | ------------------------------------------------------------------------- |
| Nonfarm payrolls                   | **−6,000** (consensus about +86,000)                                      |
| Revisions to September and October | **−78,000** combined                                                      |
| Prior 12-month average             | +67,000 a month                                                           |
| Unemployment rate                  | **4.0%**, down from 4.1%, because the labor force shrank by about 178,000 |
| Wage growth                        | about 3.0% year over year                                                 |

On the surface, unemployment fell. Underneath, employers cut jobs, earlier months were revised sharply lower, and the unemployment rate improved only because fewer people were looking for work.

And yet the Federal Reserve is still widely expected to **raise** rates on Wednesday, December 9, to 4.00%–4.25%, with all 93 economists in a Reuters poll expecting a quarter-point move. November CPI follows on Thursday.

That combination is uncomfortable for markets: a Fed tightening into a labor market that has stopped adding jobs. It also means December 9 is a double test: **the Fed decision and Nvidia's 10-Q deadline fall on the same day.**

---

## 7. What the research says: controls and models fail the same way

This is where the week connects directly to my research.

### 7.1 Passing validation on average, failing in stress

Nvidia's internal controls were certified effective in its annual report as of January 2026, and its disclosure controls were concluded effective in two quarterly reports after that. Those conclusions held while conditions were normal. Once the company came under the stress of an investigation, Congressional hearings and regulatory scrutiny, the same controls were found deficient, and the earlier conclusions were withdrawn.

That is precisely the failure pattern my research documents in **market-risk models**:

| Paper                                                                                      | What it found                                                                                                                                     |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [**When Backtests Lie**](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7652318)      | VaR models that pass the standard backtests a supervisor emphasizes breach **two to five times** their target rate in stress                      |
| [**When the Tail Lies Too**](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7689721)  | Expected Shortfall, the Basel FRTB capital measure, understates realized stress losses by **10% to 44%**, and the mandated checks do not catch it |
| [**Taming the Tail**](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7738181) _(new)_ | A regime-aware calibration method repairs both failures where strong conventional models do not                                                   |

In each case, the problem is the same: **a validation that looks clean on average hides a failure in the regime that matters most.** For a risk model, that regime is a market crisis. For a company's controls, it is the moment the people at the top come under scrutiny.

### 7.2 New on SSRN: Taming the Tail

> **Taming the Tail: Regime-Adaptive Conformal Calibration of Value-at-Risk and Expected Shortfall**
> Niraj Neupane, CA (ICAI) · November 2026
> **SSRN:** [papers.ssrn.com/sol3/papers.cfm?abstract_id=7738181](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7738181) > **Replication code and data:** [github.com/nirajneupane17/racc](https://github.com/nirajneupane17/racc)

The first two papers diagnosed the problem. This one supplies a remedy: **Regime-Adaptive Conformal Calibration (RACC)**. In plain terms, RACC keeps **two separate memories** of how a risk model has been wrong, one for calm markets and one for stressed markets, and recalibrates from the memory that matches today's conditions. It adjusts online: if breaches in the current regime run above target, it widens the risk estimate; if they run below, it tightens.

Its design principles map directly onto what a good control system needs:

| RACC property               | Why it matters for governance                                                                                                      |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Model-agnostic**          | Layers onto the risk engine a bank already runs; nothing is replaced                                                               |
| **Point-in-time**           | Uses only information available before each forecast; no look-ahead                                                                |
| **Auditable**               | A few state variables per regime that a validator can read and reproduce                                                           |
| **Honest about its limits** | The VaR leg carries a formal coverage guarantee per regime; the ES leg is a transparent, bounded adjustment, and the paper says so |

### 7.3 The strong models fail too

![Passing on average, failing in stress](/nvidia-late-10-q-material-weaknesses-openai-revenue-gap/fig6_racc_horse_race.png)

The paper tests RACC against the methods desks actually use, Filtered Historical Simulation (FHS) and GARCH–EVT, under the full validation battery.

| S&P 500, 97.5%, 2000–2026      | Breach rate | Kupiec p  | Stress Λ | ES tests | Stress ES severity | Pinball loss | Full battery |
| ------------------------------ | ----------- | --------- | -------- | -------- | ------------------ | ------------ | ------------ |
| Gaussian (weak base)           | 3.78%       | 0.000     | 4.94     | fail     | 1.38               | 0.00096      | FAIL         |
| Filtered Historical Simulation | 3.09%       | 0.004     | 1.69     | fail     | 1.10               | 0.00081      | FAIL         |
| GARCH–EVT                      | 3.06%       | 0.007     | 1.65     | fail     | 1.09               | 0.00081      | FAIL         |
| **RACC**                       | **2.54%**   | **0.834** | **1.07** | **pass** | **1.02**           | **0.00078**  | **PASS**     |

_Source: Neupane (2026), Taming the Tail, Table 1. Target breach rate 2.5%. Λ = stress breach rate ÷ target; 1.00 is correct. Lower pinball loss is better._

FHS and GARCH–EVT, the "better models", still breach about 65%–70% more often than target in stress and fail both Expected Shortfall tests. A well-specified volatility filter and an extreme-value tail are not enough, because a fixed tail does not adapt as the regime turns. RACC, wrapping deliberately the _weakest_ base model, passes every pillar, at the **lowest pinball loss**. It is more accurate, not merely more conservative.

![Zero, zero, zero, five, six](/nvidia-late-10-q-material-weaknesses-openai-revenue-gap/fig8_racc_passes.png)

| Assets passing the full battery at 97.5% (of six) | Volatility-based regime | VIX-based regime |
| ------------------------------------------------- | ----------------------- | ---------------- |
| Gaussian                                          | 0                       |                  |
| Filtered Historical Simulation                    | 0                       |                  |
| GARCH–EVT                                         | 0                       |                  |
| **RACC**                                          | **5**                   | **6**            |

_Source: Neupane (2026), Taming the Tail, Tables 2 and 4._

### 7.4 A good average can hide a bad regime

![A good average can hide a bad regime](/nvidia-late-10-q-material-weaknesses-openai-revenue-gap/fig7_regime_aware_vs_blind.png)

The single most relevant result for this week is the paper's ablation test. A **regime-blind** version, which calibrates from one pooled history, reaches roughly the same average accuracy as RACC. But it gets there by being wrong in both directions:

| S&P 500, 97.5%                  | Calm Λ   | Stress Λ |
| ------------------------------- | -------- | -------- |
| RACC (regime-aware)             | **1.01** | **1.07** |
| Global conformal (regime-blind) | 1.11     | **0.49** |

_Source: Neupane (2026), Taming the Tail, Table 5._

The regime-blind method runs hot in calm markets and over-covers stress, breaching at only half the target rate. That sounds safe, but it means holding too much capital exactly when capital is scarcest.

The governance parallel is direct. An annual control certification is a **regime-blind** test: it asks whether controls worked on average over a year. Nvidia's case shows why that is not enough. The question that matters is whether controls work **under stress**, when the people at the top are themselves the risk. Validation, whether of a model or of a control system, has to be conditional on the regime.

---

## 8. The case against my reading

**"No numbers have been restated. This is a governance story, not a financial one."** That is a fair point, and an important one. Nvidia says the weaknesses did not cause any misstatement of past financial statements, and its Q3 results stand. Demand for its chips remains enormous. If the 10-Q is filed by December 9 with no new surprises and a credible remediation plan, much of Friday's decline could prove to be an overreaction.

**"OpenAI's figures are an unaudited press report about internal targets."** Also fair. Internal targets can be aggressive, and a source told CNBC the broader trends remain strong. A shortfall against an ambitious internal goal is not the same as a decline in revenue.

**"Marvell and Salesforce show the AI economy is healthy."** True on the numbers. The question is not whether AI demand exists, but whether it is distributed the way current valuations and contracts assume.

**My assessment:** none of this week's news, taken alone, breaks the AI investment case. What changed is the **evidence standard**. Investors are moving from "tell me how fast you are growing" to "show me the revenue is real and the controls are sound." Companies that can pass that test will be fine. The market is still working out which ones those are, and until it does, the AI trade will keep trading on trust as much as on earnings.

---

## 9. What to watch

| Date / signal                                   | Why it matters                                                                                                      |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **Wed, Dec 9: Nvidia 10-Q deadline**            | Filing on time with no new surprises would ease the governance discount; a further delay would deepen it            |
| **Wed, Dec 9: Fed decision**                    | A hike into a stalling labor market raises recession risk                                                           |
| **Thu, Dec 10: November CPI**                   | Headline expected flat month on month; a hot print would make the Fed's path harder                                 |
| **The content of Nvidia's 10-Q**                | New disclosures on Taiwan shipments, export exposure or related parties would matter more than the headline numbers |
| **OpenAI's response and suppliers' commentary** | Any sign that capacity contracts are being renegotiated would turn a revenue story into a credit story              |
| **Market breadth**                              | If AI keeps falling while most stocks rise, the market is repricing one theme, not the economy                      |

## Frequently Asked Questions

**What did Nvidia tell the SEC on December 4?**
It filed Form 12b-25, a notice that it could not file its quarterly report on time. The notice discloses three material weaknesses in internal control over financial reporting, all tied to senior management, and says earlier conclusions that its controls were effective "should no longer be relied upon."

**What is a material weakness?**
Under PCAOB auditing standard AS 2201, it is a deficiency, or combination of deficiencies, in internal control over financial reporting such that there is a reasonable possibility that a material misstatement will not be prevented or detected on a timely basis. It does not mean a misstatement has occurred.

**Has Nvidia restated its financial results?**
No restatement has been announced. The filing states that the weaknesses did not result in a misstatement of previously issued financial statements, and that they could result in one in future if not remediated.

**What was reported about OpenAI's revenue?**
The Wall Street Journal reported that OpenAI's annualized revenue had stalled at about $50 billion, roughly 20% below its internal fourth-quarter target. OpenAI is private, so the figures come from press reports and are unaudited.

**How did the market react on Friday?**
The article reports the S&P 500 fell 1.47% on Friday and ended the week flat, while Nvidia fell 7.81%. It notes that more stocks in the index rose than fell, which is what a concentrated selloff looks like.

**When is Nvidia's 10-Q now due?**
December 9, within the extension period. The article notes this is also the day of the Federal Reserve decision.

**What is "Taming the Tail"?**
It is the author's November 2026 paper on SSRN proposing Regime-Adaptive Conformal Calibration (RACC), which recalibrates Value-at-Risk and Expected Shortfall models separately for calm and stressed markets.

## Conclusion and Key Takeaways

On Friday, the AI trade was asked to show its work.

Nvidia, the company at the center of the AI economy, said its internal controls had failed at the top and that earlier assurances about them could no longer be relied upon. OpenAI, one of its largest indirect customers, was reported to be running 20% below its own revenue target. Two strong earnings reports could not lift the mood, and a weak jobs report arrived days before a likely rate hike.

None of this proves the AI boom is over. It proves that the market's question has changed. For two years, the AI trade was priced on growth. It is now being priced on **evidence**: revenue that holds up, controls that work under pressure, and numbers investors can trust.

That is also the lesson of my research. A risk model, or a control system, that passes on average but fails under stress is not validated. It is untested.

- Nvidia's filing reports three material weaknesses at the entity level and no misstatement of past statements. The 10-Q is due December 9.
- The OpenAI report moved attention from the supply side of AI to the demand side.
- The market's evidence standard has changed: from growth to reliable revenue and trustworthy controls.
- Validation that looks clean on average can hide failure in the regime that matters, for risk models and for control systems alike.

> **Controls, like risk models, are only as good as their performance in the regime that matters.**

### Your take

Is Nvidia's late filing a governance problem that will pass once the 10-Q is filed, or a sign of deeper reporting risk at the center of the AI trade? Share your view in the comments.

## Methodology and Sources

This is a contributing-author article. The analysis, figures and sources are the author's, listed below as supplied. Financial Gurkha has not independently verified them, and the views are the author's own, not Financial Gurkha's. OpenAI is private, and its figures come from press reports. Research results are historical. Charts are the author's own.

**Nvidia**

- [NVIDIA, Form NT 10-Q for the quarter ended October 25, 2026 (filed Dec 4, 2026)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000095/q3fy27nt10-q.htm)
- [NVIDIA, 10-Q for the quarter ended April 26, 2026, Exhibits 31.1 and 32.1 (certifications)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000052/nvda2027q1ex311.htm)
- [NVIDIA, Form 8-K on CEO reinstatement (Nov 23, 2026)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm)
- [CASRAI, Nvidia files late 10-Q, cites control weaknesses (first late filing since 2006, per CNBC)](https://casrai.org/news/nvidia-12b-25-late-10-q-material-weaknesses-huang-probe-taiwan-shipments-2026)
- [AskTraders, Nvidia delays report over control weaknesses (closing price)](https://www.asktraders.com/analysis/nvidia-delays-report-over-control-weaknesses/)
- [Hardware Busters, Nvidia delays its 10-Q (deadline Dec 9)](https://hwbusters.com/news/nvidia-delays-its-10-q-and-says-its-financial-controls-failed-over-the-huang-probe/)
- [Stock Circle, Nvidia shares drop 8% on late filing (market value lost)](https://stockcircle.com/feed/feaf42db-a8a6-49bf-9af7-107391666489/nvidia-delays-quarterly-report-after-finding-internal-control-failures)
- [Filing Insights, NVIDIA's late 10-Q (Dec 3 close, 52-week high)](https://filinginsights.substack.com/p/nvidias-late-10-q-what-the-sec-form)

**OpenAI and AI stocks**

- [Bloomberg, OpenAI revenue slowdown report fuels global AI selloff](https://www.bloomberg.com/news/articles/2026-12-04/openai-is-falling-behind-internal-revenue-target-wsj-says)
- [CNBC, Neoclouds, chip stocks plunge as WSJ reports OpenAI fourth-quarter revenue weakness](https://www.cnbc.com/2026/12/04/openai-revenue-target-wsj.html)
- [The Motley Fool, OpenAI is reportedly 20% behind its revenue target (Oracle backlog share)](https://www.fool.com/investing/2026/12/04/openai-is-reportedly-20-behind-its-revenue-target-here-s-the-stock-with-the-most-to-lose/)
- [Four Week MBA, AI stocks slide before the open (pre-market moves, SoftBank)](https://fourweekmba.com/ai-stocks-slide-before-the-open-as-openai-fears-return/)
- [NewsLantern, OpenAI misses revenue target (Anthropic comparison)](https://newslantern.com/news/26880/2026-12-04/openai-misses-revenue-target-by-20-triggering-broad-ai-sector-sell-off)

**Earnings**

- Marvell Q3 FY2027 results: [Earnings Whispers](https://www.earningswhispers.com/epsdetails/MRVL/202610), [Neoteo](https://www.neoteo.com/en/marvell-reported-record-fiscal-q3-2027-revenue-up-52)
- [Salesforce, Record third quarter fiscal 2027 results](https://finviz.com/news/429358/salesforce-delivers-record-third-quarter-fiscal-2027-results)
- [StockAnalysis, Salesforce Q3 and Q4 forecast](https://stockanalysis.com/news/crm-q3-fy2027-earnings-weak-forecast/)
- [Four Week MBA, Salesforce falls 10% late](https://fourweekmba.com/ai-salesforce-tops-its-guide-with-11-63b-then-falls-10-late/)

**Markets and macro**

- [AP via WTOP, How major US stock indexes fared Friday 12/4/2026](https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-friday-12-4-2026)
- [Yahoo Finance / AP, weekly changes](https://finance.yahoo.com/markets/stocks/articles/major-us-stock-indexes-fared-211829885.html)
- [Open Outcry, Weekly market wrap-up and look ahead (chip stocks, Fed, calendar)](https://openoutcrytrade.substack.com/p/weekly-market-wrap-up-and-look-ahead-948)
- [Stock Market Watch, Market digest Dec 4, 2026 (VIX)](https://stockmarketwatch.com/digest/2026-12-04)
- [U.S. Bureau of Labor Statistics, Employment Situation, November 2026](https://www.bls.gov/news.release/empsit.nr0.htm)
- [CNBC, Jobs report November 2026](https://www.cnbc.com/2026/12/04/jobs-report-november-2026-.html)
- [CEO Economy, payrolls and labor force](https://ceoeconomy.com/article/us-jobs-report-november-2026-payrolls-fall-6000)

**Standards and research**

- PCAOB Auditing Standard AS 2201, An Audit of Internal Control Over Financial Reporting That Is Integrated with An Audit of Financial Statements.
- COSO (2013), Internal Control: Integrated Framework.
- Neupane, N. (2026). [Taming the Tail: Regime-Adaptive Conformal Calibration of Value-at-Risk and Expected Shortfall](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7738181). SSRN 7738181.
- Neupane, N. (2026). [When the Tail Lies Too](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7689721). SSRN 7689721.
- Neupane, N. (2026). [When Backtests Lie](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7652318). SSRN 7652318.

<sub>OpenAI's figures come from press reports of private information and are unaudited. The implied OpenAI target in the chart and the Nvidia market-value loss are approximations. Pre-market moves are not closing prices. Nvidia states that no previously issued financial statements were misstated; nothing in this article suggests otherwise. Research results are historical. Charts © Niraj Neupane.</sub>

### Read the research

- **NEW: Taming the Tail: Regime-Adaptive Conformal Calibration of Value-at-Risk and Expected Shortfall.** [SSRN 7738181](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7738181) · [Code](https://github.com/nirajneupane17/racc)
- **When the Tail Lies Too: Governance-Grade Backtesting of Expected Shortfall under Regime Shifts.** [SSRN 7689721](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7689721)
- **When Backtests Lie: A Governance-Grade Validation Framework for Machine-Learning Value-at-Risk Models under Regime Shifts.** [SSRN 7652318](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7652318)
- **Systemic Tail Episode Risk (STER)** · [SSRN 7534899](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7534899)
- **Conditional Tail Episode Risk (CTER)** · [SSRN 7502499](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7502499)
- **ML-LiqVaR** · [SSRN 7222958](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7222958)
- **Backtesting VaR Models Under SR 11-7** · [SSRN 7170418](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7170418)
- [All papers: SSRN author page](https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=12339168)

### About the author

**Niraj Neupane, CA (ICAI)**, is a Quantitative Researcher at **Korvane**, a Financial Economist at **Calderyn Institute**, and the founder of **Wall Street Feed**. His research covers Value-at-Risk, Expected Shortfall, tail risk and the validation of AI risk models, and is published on SSRN. See his [author page](/about/niraj).

[LinkedIn](https://www.linkedin.com/in/nirajneupane17/) · [GitHub](https://github.com/nirajneupane17) · [SSRN](https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=12339168)

_Not Financial Gurkha views. Views of the author. Not investment advice._
