---
date: '12/14/2026'
title: 'Signed Is Not Funded: The Week the AI Boom Became a Counterparty-Risk Problem'
subtitle: 'The market stopped asking whether AI demand is real. It started asking who is left holding the exposure if the buildings arrive late.'
categories:
  [
    'AI Trade',
    'Counterparty Risk',
    'Nvidia',
    'Broadcom',
    'Nscale',
    'OpenAI',
    'Anthropic',
    'Data Centers',
    'Federal Reserve',
    'Interest Rates',
    'Credit Risk',
    'Quantitative Research',
    'SSRN',
    'Signals',
    'wall street',
  ]
image: '/signed-is-not-funded-ai-counterparty-risk/fig3_nvidia_commitments.png'
author: 'Niraj Neupane'
---

![Aerial rendering of a planned AI data-center campus set among fields beside a highway](/signed-is-not-funded-ai-counterparty-risk/hero_ai_data_center_campus.jpg)

*MARKETS · AI CREDIT · COUNTERPARTY RISK · RATES · NEW RESEARCH*

The Fed raised rates and pencilled in more. Inflation held at 3.7%. Nvidia's delayed quarterly report showed it now guarantees up to $118 billion of other companies' obligations. A $45 billion data-center contract stopped construction because the money was not in place, and Broadcom's chief executive said he plans on only about 60% of next year's planned sites being ready. The market stopped asking whether AI demand is real. It started asking who is left holding the exposure if the buildings arrive late.

**By Niraj Neupane, CA (ICAI)**  
*Quantitative Researcher, Korvane · Financial Economist, Calderyn Institute · Founder, Wall Street Feed*

---

## The week by the numbers

| Measure | Level | Change |
|---|---|---|
| S&P 500 | 7,066.17 | −3.2% for the week |
| Nasdaq Composite | 23,587.96 | −2.5% |
| Dow Jones Industrial Average | 48,993.88 | −3.5% |
| Russell 2000 | 2,646.16 | −4.6% |
| S&P 500 on Thursday, Dec 10 | −2.9% | Nearly 95% of its stocks fell |
| Fed funds target | 4.00%–4.25% | +25 bp, unanimous 12–0 |
| Fed's median 2027 rate projection | 4.6% | Up from 4.1% in September |
| November CPI | 3.7% y/y | −0.1% m/m; core 2.9% y/y |
| 10-year / 2-year Treasury, Dec 11 | 4.88% / 4.74% | A 14 bp curve |
| WTI / Brent, Dec 11 | $77.20 / $84.77 | −7.2% / −7.5% for the week |
| Broadcom AI chip revenue, Q4 | $22.3B | +245% y/y |
| Nvidia guarantees, maximum gross exposure | $118B | $105B tied to one OpenAI campus |

> **What happened.** The Fed hiked on Wednesday and signalled more to come. On Thursday, inflation stayed at 3.7% and Nscale paused construction at a West Virginia campus central to a $45 billion compute contract with Anthropic, because its financing was not fully in place. The S&P 500 had its third-worst day of the year. Broadcom, which beat and raised, was the only technology stock that rose.

---

### What's in this report

- [The week by the numbers](#the-week-by-the-numbers)
- [1. A week with one bad day](#1-a-week-with-one-bad-day)
- [2. The rate shock: higher for longer is now the Fed's own forecast](#2-the-rate-shock-higher-for-longer-is-now-the-feds-own-forecast)
  - [Why a quarter point matters so much to a data center](#why-a-quarter-point-matters-so-much-to-a-data-center)
- [3. The trigger: a $45 billion contract without the money behind it](#3-the-trigger-a-45-billion-contract-without-the-money-behind-it)
- [4. Nvidia's 10-Q: the balance sheet behind the boom](#4-nvidias-10-q-the-balance-sheet-behind-the-boom)
  - [An accountant's reading: three kinds of promise](#an-accountants-reading-three-kinds-of-promise)
- [5. Broadcom: demand raised, delivery haircut](#5-broadcom-demand-raised-delivery-haircut)
- [6. The macro context: $1.9 trillion of borrowing ahead](#6-the-macro-context-19-trillion-of-borrowing-ahead)
- [7. What the research says: exposure lies in the same way models do](#7-what-the-research-says-exposure-lies-in-the-same-way-models-do)
  - [The design](#the-design)
  - [Finding 1: exposure nearly doubles in stress, but the multiplier is fine](#finding-1-exposure-nearly-doubles-in-stress-but-the-multiplier-is-fine)
  - [Finding 2: calm-calibrated capital is short by half in stress](#finding-2-calm-calibrated-capital-is-short-by-half-in-stress)
  - [Finding 3: it works out of sample](#finding-3-it-works-out-of-sample)
  - [What this means for the AI buildout](#what-this-means-for-the-ai-buildout)
  - [The same disease in market risk](#the-same-disease-in-market-risk)
- [8. The case against my reading](#8-the-case-against-my-reading)
- [9. What to watch](#9-what-to-watch)
- [The bottom line](#the-bottom-line)
  - [Your take](#your-take)
  - [About the author](#about-the-author)
  - [Sources](#sources)

---

## 1. A week with one bad day

![Two charts: the S&P 500 daily close from December 4 to 11, with a 2.9% drop on Thursday, December 10, and weekly losses of 3.2% for the S&P 500, 2.5% for the Nasdaq, 3.5% for the Dow and 4.6% for the Russell 2000](/signed-is-not-funded-ai-counterparty-risk/fig1_week_one_bad_day.png)

The week looks worse in a table than it felt for four of its five days. The S&P 500 lost 1.0% on Monday, recovered half of it on Tuesday, and closed almost exactly flat on Wednesday, the day of the Fed decision. Then came Thursday. The S&P 500 fell 211.50 points, or 2.9%, to 7,046.57; the Dow lost 1,586.58 points, or 3.1%; the Nasdaq fell 3.0%. According to the Associated Press, nearly 95% of the stocks in the S&P 500 fell that day.

Friday's rebound was partial and narrow. The Nasdaq rose 1.1% and the S&P 500 0.3%, while the Dow and the Russell 2000 closed lower. For the week, the S&P 500 lost 3.2%, the Nasdaq 2.5%, the Dow 3.5% and the Russell 2000 4.6%. Schaeffer's Investment Research called it the second-worst week of 2026 and the second straight losing week for the Dow and the S&P 500.

Two details matter more than the headline numbers.

**First, small caps fell hardest.** The Russell 2000 lost more than the Nasdaq. That is unusual in a week described as an "AI selloff", and it tells us the market was pricing the **cost of money**, not only the fate of a few technology names. Smaller companies borrow more at floating rates and have less access to the bond market. When the Fed says rates will rise further, they feel it first.

**Second, the breadth on Thursday was extreme.** A day on which 95% of stocks fall is not a sector rotation. It is a repricing of the discount rate across the whole market, triggered by a sector event. That is the pattern risk models struggle with most, and it is where the research section of this article picks up.

---

## 2. The rate shock: higher for longer is now the Fed's own forecast

![Two charts: the Fed's median rate projection for 2027 rising to 4.6% in December from 4.1% in September, and headline CPI at 3.7% and core CPI at 2.9% in November 2026](/signed-is-not-funded-ai-counterparty-risk/fig2_rates_inflation.png)

The Federal Reserve raised its target range by a quarter point to 4.00%–4.25% on December 9, in a 12–0 vote. It was the second hike in three meetings. The statement replaced October's wait-and-see language with a sentence that sounds like a commitment: *"Today's policy action will help support a timely return of inflation to the Committee's 2 percent goal."*

The projections were more important than the hike. The median rate projection for the end of 2027 rose to **4.6%**, from 4.1% in September. The 2028 median rose to 4.1% from 3.9%. In plain terms, the committee now expects roughly two more quarter-point hikes next year and a higher rate for longer after that.

Thursday's CPI report did not argue against them. Prices fell 0.1% in November, almost entirely because gasoline fell 8.6% for the month. But the annual rate stayed at 3.7%, the same as September (no annual figure was published for October because of the 2025 shutdown), and **core inflation rose 0.2% for the month and 2.9% for the year**, up from 2.6% in September. Falling oil is helping the headline. The underlying trend is not improving.

![Fed Chair Kevin Warsh speaking at a Federal Reserve podium](/signed-is-not-funded-ai-counterparty-risk/photo_kevin_warsh_fed_press_conference.jpg)

In his press conference, Chair Kevin Warsh said "the technology sector remains the largest driver" of business investment growth. That sentence is the bridge between the two halves of this week. The economy's investment engine is a capital-intensive buildout financed largely with debt, and the central bank has just told the market that debt will cost more for longer.

### Why a quarter point matters so much to a data center

A data center is, financially, a long-duration bond. It costs a great deal up front and pays back through leases over 10 to 20 years. Its value is the present value of those lease payments, so it is very sensitive to the discount rate.

A simple illustration, using a 20-year stream of equal annual lease payments:

| Discount rate | Present value of $1 per year for 20 years | Change vs. 7% |
|---|---|---|
| 6% | $11.47 | +8.3% |
| 7% | $10.59 | — |
| 8% | $9.82 | −7.3% |

*Illustrative arithmetic, not a valuation of any specific project.*

A 100 bp rise in the project's discount rate cuts its value by about 7%. That sounds manageable until leverage is added. If the project is 70% debt-financed, a 7.3-point fall in project value falls entirely on the 30% equity slice, a loss of roughly **24% of the equity**. That is why higher rates hit the builders and financiers of AI infrastructure much harder than they hit the companies that sell chips into it, at least at first.

---

## 3. The trigger: a $45 billion contract without the money behind it

![Photo illustration of transmission towers and power lines over a data-center campus](/signed-is-not-funded-ai-counterparty-risk/photo_data_center_power_lines.jpg)

On December 9, Nscale, a UK-based, Nvidia-backed AI cloud provider, announced a "managed ramp-down" of construction at its **Monarch Compute Campus** in Mason County, West Virginia. The facts, as reported:

| Item | Detail |
|---|---|
| Site | 2,250 acres; planned capital investment above $69 billion |
| Invested so far | About $1 billion, reportedly |
| Anchor contract | A six-year, $45 billion compute agreement with Anthropic, signed in August 2026, covering about 460 MW |
| Reason for the pause | Nscale said financing "is not fully in place" and market conditions are stretching the timeline |
| Plan | Expects financing to close and work to resume in the first quarter of 2027 |
| Reported next step | Talks with Nvidia about a possible credit backstop; a financing deadline in February 2027 |

Nscale denied that it might sell the campus and said it remains committed to the project. The contract with Anthropic has not been cancelled.

The market's reaction was out of proportion to one paused site, and for a reason. Baird analyst Mig Dobre put the issue in one sentence: *"A large customer contract is not equivalent to funded data center construction."*

That sentence describes a gap that every analyst knows about and most valuation models ignore. A signed contract is a promise to pay for capacity **once it exists**. The capacity only exists if someone funds the land, the power connection, the building and the chips. If financing conditions tighten, the contract is still signed, but the asset is late, and everyone whose revenue depends on that asset is exposed to the delay.

On Thursday, that exposure became visible all at once. AI cloud providers fell; Nebius was down 8.7% at one point in the session. Nvidia closed 5.5% lower. The selling also reached the physical supply chain: Caterpillar fell as much as 6.8% during the day, and Baird estimated that up to $1.4 billion of Caterpillar's backlog could be tied to the project; GE Vernova fell 4.7%. A single financing delay moved a chip designer, two cloud providers, a machinery maker and a power-equipment supplier on the same day.

**This is what correlated counterparty risk looks like.** The AI buildout is not a set of independent bets. It is a network in which the same counterparties appear on many balance sheets, and in which the same driver, the cost and availability of financing, affects all of them at once.

---

## 4. Nvidia's 10-Q: the balance sheet behind the boom

![Two charts: Nvidia's $518 billion of commitments by type, led by $390 billion for supply and capacity, and its $118 billion of maximum guarantees next to $53.5 billion of cash and marketable securities](/signed-is-not-funded-ai-counterparty-risk/fig3_nvidia_commitments.png)

Nvidia filed its delayed quarterly report on December 9, at 4:41 p.m., within the extension it had sought. Last week's article on this site covered the governance side: the company again concluded that its disclosure controls were **not effective** as of October 25, and again stated that the material weaknesses did not cause a misstatement of previously issued financial statements. Remediation will take time to prove.

This week the more important part of the filing is in the notes on commitments and guarantees.

**Commitments of $518 billion.** About $390 billion is supply and capacity, $74 billion is data-center leases that have not yet started, $28 billion is cloud-service agreements, $20 billion is equity investments and $6 billion is capital spending. About $222 billion falls due in fiscal 2028.

**Guarantees with a maximum gross exposure of $118 billion**, up from $108.5 billion a quarter earlier:

| Guarantee | Maximum gross exposure | What it covers |
|---|---|---|
| SB Energy (PORTS-Pike campus, Ohio) | $105.0B | Lease and power payments for about 4.25 GW, built in nine phases, under 20-year leases to an OpenAI affiliate |
| Power and systems credit support | $9.5B | New this quarter |
| Land, power and shell for neocloud partners | $3.5B | Partners' data-center lease obligations if they default |
| **Total** | **$118.0B** | No guarantee payments made to date |

For scale, $118 billion is more than twice the $53.5 billion in cash and marketable debt securities Nvidia held at the end of the quarter.

The filing also contains three conditions that reduce the risk, and fairness requires stating them. The SB Energy leases cannot start until SB Energy successfully finances the project. Nvidia's exposure declines as OpenAI makes its lease payments. And the guarantees end if OpenAI reaches a satisfactory credit rating. Nvidia also warned, separately, that AI cloud partners facing tight funding, late construction or power shortages could slow their rollouts.

### An accountant's reading: three kinds of promise

From a CA's perspective, the most useful thing an investor can do with these numbers is to stop adding them up. A commitment, a lease not yet started and a guarantee are different kinds of obligation, and they behave differently under stress. KBRA, the rating agency, made the same point in its research on the largest AI companies: fixed obligations, capacity commitments and contingent support "should be analyzed separately."

| Type | Example in Nvidia's filing | When it becomes cash | What drives the risk |
|---|---|---|---|
| Purchase and capacity commitments | $390B supply and capacity | On schedule, if the supply is delivered | Whether Nvidia's own demand holds |
| Leases not yet commenced | $74B | When the facility is ready | Construction and power timelines |
| Guarantees (contingent) | $118B maximum | Only if a partner defaults | **The partner's credit quality, and how it moves with Nvidia's own fortunes** |

The accounting treatment reflects this. Under U.S. GAAP (ASC 460), a guarantor records a liability at inception for the fair value of its stand-ready obligation and must disclose the maximum potential future payments, which is why the filing shows "maximum gross exposure". For many financial guarantees, the contingent element is then measured under the current expected credit loss model (ASC 326), which looks at expected losses over the whole life of the exposure, not only losses that are already probable. In other words, the accounting framework already asks the right question: **what is the expected loss, given how the counterparty's credit could evolve?**

The hard part is the last row of the table. A guarantee of a customer's obligations is most likely to be called in exactly the scenario in which the customer's business, and the guarantor's own sales to that customer, are weakest. That is the definition of **wrong-way risk**, and it is the subject of my newest research.

---

## 5. Broadcom: demand raised, delivery haircut

![Two charts: Broadcom AI semiconductor revenue of $16.7 billion, $22.3 billion and a $26.0 billion guide, and a grid of 40 planned 2028 sites with about 24 expected to come online](/signed-is-not-funded-ai-counterparty-risk/fig4_broadcom_haircut.png)

Broadcom's results on December 9 were the strongest evidence this week that AI demand is not the problem.

- Fourth-quarter revenue of $35.4 billion, up 97% from a year earlier, against a consensus near $34.9 billion.
- AI semiconductor revenue of $22.3 billion, up 245%, after $16.7 billion the quarter before.
- First-quarter guidance of about $38.7 billion in revenue and $26.0 billion in AI semiconductor revenue.
- Fiscal 2027 AI revenue guidance raised to $125 billion from $115 billion, an 11% dividend increase and a new $20 billion buyback.

The most important sentence of the call was not a number. Asked about the risks to 2028 from politics, financing, land, power and shells, CEO Hock Tan said Broadcom tracks about 40 data-center sites that customers plan to deploy in 2028, and expects "maybe 60%" of them to come online. Broadcom applies what he called *"a judgment, a haircut, call it, to bring down to a level that we feel is more realistic and achievable."*

The market's reaction is the lesson. On Thursday, the day the S&P 500 fell 2.9%, Broadcom rose about 3%, according to Reuters, the only technology stock to gain. The company that **discounted its own customers' plans** was rewarded. The companies whose valuations assume that every signed contract becomes a building on time were sold.

In risk-management language, Broadcom did something specific. It did not lower its estimate of demand. It lowered its estimate of **delivery**, using a probability that reflects the current environment rather than the benign one in which the contracts were signed. That is a regime-conditional calibration, done by judgment. The next section shows why it matters and how large the error is when it is not done.

---

## 6. The macro context: $1.9 trillion of borrowing ahead

The buildout's financing needs are not shrinking. On December 8, KBRA forecast about $550 billion of AI-related debt issuance in 2027, $650 billion in 2028 and $700 billion in 2029, **$1.9 trillion over three years**. Its outlook also contains the clearest statement of the risk I have seen from a rating agency:

> Financial distress at a major AI counterparty "could simultaneously trigger payment defaults, contract terminations, declining collateral values, and lower recoveries."

Every item on that list moves in the same direction at the same time. That is what makes it wrong-way risk rather than ordinary credit risk.

Put together, the week's facts form one chain:

1. The Fed expects higher rates for longer, which raises the discount rate on every long-dated project.
2. Higher financing costs delay projects that are signed but not funded (Nscale).
3. Delays reduce near-term demand for the equipment those projects would buy (the reaction in Nvidia, Caterpillar and GE Vernova shares).
4. The same delays weaken the credit of the developers whose obligations are guaranteed by the equipment suppliers (Nvidia's $118 billion of guarantees).

Step 4 is the one most models miss: **exposure and default risk rise together**, because they share a driver.

---

## 7. What the research says: exposure lies in the same way models do

My earlier papers documented a single pattern in market-risk models. A model calibrated on history that is mostly calm passes standard validation on average and fails in stress. *When Backtests Lie* (SSRN 7652318) showed it for Value-at-Risk, *When the Tail Lies Too* (SSRN 7689721) for Expected Shortfall, and *Taming the Tail* (SSRN 7738181) introduced a remedy, regime-adaptive conformal calibration (RACC).

My newest paper, now on SSRN (7770459), **When Exposure Lies: Regime-Conditional Wrong-Way Risk and the Adequacy of Counterparty Credit Exposure Measures**, carries the same question into counterparty credit risk, the area this week's news is really about.

### The design

The study builds a stylised dealer netting set (receiver-fixed interest-rate swaps and FX forwards) and marks it to market using **real public risk factors from 2002 to 2026**. Each counterparty's default risk is driven by a structural distance-to-default linked to the real equity market. Wrong-way risk therefore is not assumed through a copula; it is **inherited from how markets actually co-move in stress**: in a flight to quality, rates fall (so receiver swaps gain value and exposure rises) at the same time as equities fall and counterparty credit deteriorates.

The paper then tests three ways of setting counterparty capital under the Basel form, capital = α × EEPE (effective expected positive exposure), where Basel's α = 1.4 is meant to cover the extra risk from wrong-way dependence:

| Rule | Capital | What it represents |
|---|---|---|
| A. Regime-blind | 1.4 × EEPE calibrated on calm history | Common practice when the history is mostly benign |
| B. Static stress floor | 1.4 × EEPE calibrated on stress | Basel's stressed-EEPE remedy |
| C. Regime-conditional | Exposure and multiplier calibrated for the current regime | The paper's proposed remedy |

### Finding 1: exposure nearly doubles in stress, but the multiplier is fine

![Two charts: effective exposure of 1.72% of notional calibrated on calm and 3.27% calibrated on stress, and the wrong-way multiplier below Basel's 1.4 for all eight counterparties](/signed-is-not-funded-ai-counterparty-risk/fig5_exposure_vs_alpha.png)

Effective exposure calibrated on stress is **1.90 times** exposure calibrated on calm (robust range 1.55 to 1.98 times across block lengths and book compositions).

The empirical wrong-way multiplier α*, the ratio of default-weighted exposure to ordinary exposure, stays **between 1.04 and 1.20 even in stress**, below Basel's 1.4 for every counterparty (robust range 1.10 to 1.16).

That combination is the key result. The common intuition is that wrong-way risk means "the multiplier is too small". The data say the opposite: Basel's α is adequate to conservative. The problem is the exposure level that α multiplies.

### Finding 2: calm-calibrated capital is short by half in stress

![Bar chart of capital adequacy ratios in calm and stress: regime-blind 0.98 and 1.54, static stress floor 0.51 and 0.81, regime-conditional 1.00 and 1.00](/signed-is-not-funded-ai-counterparty-risk/fig6_capital_adequacy.png)

An adequacy ratio above 1.0 means the capital held is less than the capital the regime requires.

- **Regime-blind capital** has an adequacy ratio of **0.98 in calm**, which passes, and **1.54 in stress**, which means **100% of counterparties are under-capitalised**.
- **Basel's static stress floor** is safe in stress (0.81) but holds roughly **twice the necessary capital in calm** (0.51), because a through-the-cycle floor cannot stand down when conditions normalise.
- **Regime-conditional calibration** brings adequacy to **1.00 in both regimes**.

This is a calibration failure, not a multiplier failure. A bigger fixed α would make calm capital even more excessive and still not respond to the regime.

### Finding 3: it works out of sample

![Bar chart of median adequacy in the walk-forward test: 0.96 and 0.97 in calm quarters, and 1.18 for the regime-blind rule against 1.00 for the regime-conditional rule in stressed quarters](/signed-is-not-funded-ai-counterparty-risk/fig7_walkforward.png)

The paper also runs a walk-forward test over 246 monthly valuation dates from 2005 to 2026, using only information available on each date. An online, VIX-triggered regime-conditional rule improves the **median adequacy in quarters that turned out stressed from 1.18 to 1.00**, while leaving calm quarters essentially unchanged (0.96 to 0.97). A residual mean shortfall remains, because the onset of stress is only partly predictable. I report that honestly; no method sees a crisis before it starts.

### What this means for the AI buildout

The paper studies swaps and FX forwards, not data-center guarantees, so the mapping is an analogy, not a measurement. But the mechanism carries over directly:

| In the paper | In this week's news |
|---|---|
| Exposure calibrated on calm history | Guarantees and commitments sized when financing was cheap and every signed contract looked fundable |
| Exposure nearly doubles in stress | Late or unfunded projects increase the probability that guarantees are called and the size of what is drawn |
| The multiplier is not the problem | Adding a generic "AI risk premium" does not fix a model that assumes 100% delivery |
| Regime-conditional calibration restores adequacy | Broadcom's 60% delivery haircut is the same idea, applied by judgment |

The investors who sold the stocks most exposed to signed-but-unfunded capacity this week were, in effect, recalibrating exposure from a calm regime to a tighter one. The research suggests that the right response is not panic and not a blanket discount. It is a calibration that changes with the regime, and is checked against what the regime actually delivers.

### The same disease in market risk

![Bar chart of stress coverage ratios for the S&P 500 at 97.5%: Gaussian 4.94, Filtered Historical Simulation 1.69, GARCH–EVT 1.65 and RACC 1.07](/signed-is-not-funded-ai-counterparty-risk/fig8_racc_stress_coverage.png)

The same pattern appears in market risk. In *Taming the Tail*, on the S&P 500 at the 97.5% level, a Gaussian model breaches **4.94 times** its target rate in stress. The industry-standard Filtered Historical Simulation and GARCH–EVT models still breach about 1.65 to 1.69 times their target. RACC, which keeps separate calm and stress calibration pools, brings the stress ratio to **1.07**, with a Kupiec test p-value of 0.834 on overall coverage.

Across four papers, the result is the same: **risk measures fail in stress not because the formulas are wrong but because they are calibrated on the wrong regime.** This week, the same failure was priced in equity markets, in real time, through the AI supply chain.

---

## 8. The case against my reading

A serious argument should state the strongest objections to itself.

**AI demand is not weakening.** Broadcom raised its 2027 AI guidance by $10 billion and guided to another record quarter. Nvidia's data-center revenue more than doubled in its latest quarter. A financing delay is not a demand problem.

**One project is not a trend.** Nscale says it expects financing to close and work to resume in the first quarter of 2027. The Anthropic contract has not been cancelled. If the financing closes on schedule, Thursday will look like an over-reaction.

**Maximum exposure is not expected loss.** Nvidia has paid nothing under its guarantees. The SB Energy leases do not begin until the project is financed, exposure declines as OpenAI pays, and the guarantees end if OpenAI reaches a satisfactory credit rating. Those features are designed to limit wrong-way risk.

**The macro picture has offsets.** Oil fell more than 7% this week, which will help headline inflation in December. Stocks rebounded partly on Friday. The Fed's projections can change quickly if the labour market weakens further.

**The research is an analogy.** My paper measures wrong-way risk in a stylised dealer book of swaps and FX forwards, using public data. It does not model data-center leases, and its numbers should not be read as estimates for Nvidia or any other company.

My view is that each of these points is fair and none of them removes the central issue. The question for 2027 is not whether AI demand exists. It is whether the financing, the power and the buildings arrive on time, and how much exposure sits with companies whose own fortunes move with that answer.

---

## 9. What to watch

![The words Federal Reserve carved in marble above a building entrance](/signed-is-not-funded-ai-counterparty-risk/photo_federal_reserve_building.jpg)

| Event | Date | Why it matters |
|---|---|---|
| **Oracle fiscal Q2 2027 results** | Mon, Dec 14, after the close | Capital spending, free cash flow and financing plans of the most debt-dependent hyperscaler |
| **Micron results** | This week | Memory demand and pricing, a direct read on AI hardware orders |
| **PCE inflation** | Wed, Dec 23 | The Fed's preferred inflation gauge |
| **December CPI** | Jan 13, 2027 | The last inflation report before the next Fed meeting |
| **FOMC decision** | Jan 27, 2027 | Whether the first of the projected 2027 hikes comes early |
| **Nscale financing** | Q1 2027 (reported deadline in February) | Whether "signed" becomes "funded", and whether Nvidia provides a backstop |
| **Nvidia remediation** | Ongoing | Evidence that new controls are operating and tested |
| **AI credit spreads and issuance** | Ongoing | The price at which the $1.9 trillion KBRA expects actually gets financed |

---

## The bottom line

This was the week the AI trade moved from the equity analyst's desk to the credit officer's.

The demand is real; Broadcom proved that. But demand is a contract, and a contract is not a building. Between the two sit land, power, construction and, above all, financing. The Fed has just told the market that financing will cost more for longer. In that regime, the companies that matter most are the ones that have promised to stand behind their customers, because their exposure grows exactly when their customers weaken.

My research shows the same failure in every risk measure I have tested: models calibrated in calm conditions look adequate until the regime changes, and then fall short by large margins. The fix is not a bigger fixed buffer. It is a calibration that changes with the regime.

> **Signed is not funded, and calm is not stress. The AI buildout now has to be priced for both differences.**

---

### Your take

Is the Nscale pause an isolated financing delay, or the first visible sign that the AI buildout's counterparty risk is being repriced? Share your view in the comments.

---

> **Read the research**
>
> **NEW: When Exposure Lies: Regime-Conditional Wrong-Way Risk and the Adequacy of Counterparty Credit Exposure Measures**  
> [papers.ssrn.com/sol3/papers.cfm?abstract_id=7770459](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7770459) · Code: [github.com/nirajneupane17/when-exposure-lies](https://github.com/nirajneupane17/when-exposure-lies)
>
> **Taming the Tail: Regime-Adaptive Conformal Calibration of Value-at-Risk and Expected Shortfall**  
> [papers.ssrn.com/sol3/papers.cfm?abstract_id=7738181](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7738181) · Code: [github.com/nirajneupane17/racc](https://github.com/nirajneupane17/racc)
>
> **When the Tail Lies Too: Governance-Grade Backtesting of Expected Shortfall under Regime Shifts**  
> [papers.ssrn.com/sol3/papers.cfm?abstract_id=7689721](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7689721)
>
> **When Backtests Lie: A Governance-Grade Validation Framework for Machine-Learning Value-at-Risk Models under Regime Shifts**  
> [papers.ssrn.com/sol3/papers.cfm?abstract_id=7652318](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7652318)
>
> **Systemic Tail Episode Risk (STER)** · [SSRN 7534899](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7534899)  
> **Conditional Tail Episode Risk (CTER)** · [SSRN 7502499](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7502499)  
> **ML-LiqVaR** · [SSRN 7222958](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7222958)  
> **Backtesting VaR Models Under SR 11-7** · [SSRN 7170418](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7170418)
>
> **All papers:** [SSRN author page](https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=12339168)

---

### About the author

**Niraj Neupane, CA (ICAI)**, is a Quantitative Researcher at **Korvane**, a Financial Economist at **Calderyn Institute**, and the founder of **Wall Street Feed**. His research covers Value-at-Risk, Expected Shortfall, tail risk, counterparty credit exposure and the validation of AI risk models, and is published on SSRN.

[LinkedIn](https://www.linkedin.com/in/nirajneupane17/) · [GitHub](https://github.com/nirajneupane17) · [SSRN](https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=12339168)

*Views expressed are the author's own and are not investment advice.*

*Not Financial Gurkha views. Views of the author.*

---

### Sources

**Markets**

- [AP via La Nación, How major US stock indexes fared Thursday 12/10/2026](https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-12102026-nid10122026/)
- [STL.News, Stock Market Closing Report, December 11, 2026 (closes, weekly changes, oil)](https://www.stl.news/stock-market-closing-report-december-11-2026/)
- [CNN via KRDO, weekly index changes](https://krdo.com/?p=1782634)
- Stock Market Watch, Nightly Market Digest, [Dec 7](https://stockmarketwatch.com/digest/2026-12-07) and [Dec 8, 2026](https://stockmarketwatch.com/digest/2026-12-08)
- [investingLive, Thursday closing levels](https://investinglive.com/stocks/broad-selloff-in-stocks-and-other-asset-classes-as-market-digest-higher-rates/)
- [Finviz / Schaeffer's, Tech helps S&P 500, Nasdaq finish the week strong](https://finviz.com/news/432865/tech-helps-sp-500-nasdaq-finish-the-week-strong)
- [Advisor Perspectives, Treasury Yields Snapshot: December 11, 2026](https://www.advisorperspectives.com/dshort/updates/2026/12/11/treasury-yields-snapshot-december-11-2026)
- [AP via WSOC, Nvidia close on Dec 10](https://www.wsoctv.com/news/business/asian-stocks-climb/TYIJN2SOBM3L7OH3UXEVTVGW7U/)
- [Reuters via GV Wire, Wall Street tumbles almost 3% (Broadcom the only tech gainer)](https://gvwire.com/2026/12/10/wall-street-tumbles-almost-3-as-ai-fears-jolt-tech-more-rate-hikes-seen/)

**Federal Reserve and inflation**

- [Federal Reserve, FOMC statement and implementation note, December 9, 2026](https://federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm)
- [FourWeekMBA, Fed hikes to 4%–4.25% in a 12–0 vote; 2027 dot rises to 4.6%](https://fourweekmba.com/ai-fed-hikes-to-4-4-25-in-a-12-0-vote-2027-dot-rises-to-4-6/)
- [StockAnalysis, US inflation holds at 3.7% in November](https://stockanalysis.com/news/cpi-inflation-november-2026/)
- [InsiderFinance, U.S. CPI falls 0.1% in November](https://www.insiderfinance.io/news/u-s-cpi-falls-0-1-in-november-as-annual-rate-hits-3-7)
- [Benzinga, CPI report and upcoming releases](https://www.benzinga.com/node/64028873)

**Nscale and the AI supply chain**

- [CryptoBriefing (citing Reuters), Nscale pause stokes AI funding worries](https://cryptobriefing.com/nscale-pause-stocks-fall-ai-funding-worries/)
- [Benzinga, Nebius slips as Nscale pauses West Virginia campus](https://www.benzinga.com/node/64049773)
- [Parameter, CoreWeave, Nebius and IREN fall after Nscale pause (Baird quote)](https://parameter.io/coreweave-nebius-and-iren-stocks-fall-after-nscale-pauses-data-center-work/)
- [JournalArta, Caterpillar falls up to 6.8% after Nscale halt](https://journalarta.com/en/2026/12/11/caterpillar-falls-nscale-halts-ai-data-center/)

**Nvidia**

- [Benzinga, Nvidia files delayed 10-Q ($518B commitments, guarantees)](https://www.benzinga.com/node/64020513)
- [24/7 Wall St., Nvidia's 10-Q shows guarantees for AI cloud partners](https://247wallst.com/investing/2026/12/10/nvidias-10-q-shows-up-to-9-5-billion-of-guarantees-for-its-ai-cloud-partners/)
- [Data Center Knowledge, Nvidia AI surge comes with $118 billion in guarantees](https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees)
- [The Motley Fool via Webull, $118 billion vs. cash and securities](https://www.webull.com/news/15942096071421952)
- FourWeekMBA, SB Energy lease conditions: https://fourweekmba.com/ai-nvidias-105b-openai-default-clause-isnt-new-a-catch-is/ · https://fourweekmba.com/ai-nvidias-105b-guarantee-tops-six-months-of-free-cash-flow/
- [CryptoBriefing, Nvidia files delayed quarterly report (filing time)](https://cryptobriefing.com/nvidia-delayed-10q-internal-control-weaknesses/)

**Broadcom**

- [Broadcom, Form 8-K, Q4 and fiscal 2026 results](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000089/avgo-11012026x8kxex99.htm)
- [Broadcom, Form 8-K, Q3 fiscal 2026 results](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000076/avgo-08022026x8kxex99.htm)
- [Benzinga, Hock Tan on the 2028 haircut](https://www.benzinga.com/node/64022811)
- [GuruFocus, Broadcom Q4 2026 earnings call highlights](https://www.gurufocus.com/news/9249090)

**Credit**

- KBRA, AI Ecosystem 2027 Outlook: Credit Risks Behind the Buildout (Dec 8, 2026): [kbra.com/publications/SVJrWgCY](https://www.kbra.com/publications/SVJrWgCY) · [kbra.com/publications/vGqpdnPt](https://www.kbra.com/publications/vGqpdnPt)
- [KBRA, AI Credit: Off to the Races (Aug 26, 2026)](https://www.kbra.com/publications/FNftdPGC)

**Standards and research**

- FASB ASC 460, Guarantees; FASB ASC 326, Financial Instruments — Credit Losses.
- Basel Committee on Banking Supervision, CRE53: Internal models method for counterparty credit risk (alpha and stressed EEPE).
- Neupane, N. (2026). When Exposure Lies: Regime-Conditional Wrong-Way Risk and the Adequacy of Counterparty Credit Exposure Measures. SSRN 7770459. Code: [github.com/nirajneupane17/when-exposure-lies](https://github.com/nirajneupane17/when-exposure-lies)
- Neupane, N. (2026). Taming the Tail: Regime-Adaptive Conformal Calibration of Value-at-Risk and Expected Shortfall. SSRN 7738181.
- Neupane, N. (2026). When the Tail Lies Too. SSRN 7689721.
- Neupane, N. (2026). When Backtests Lie. SSRN 7652318.

<sub>Intraday moves (Nebius, Caterpillar, GE Vernova) are as reported during the session and are not closing prices. Nscale's investment, financing deadline and Nvidia talks are as reported and unconfirmed by the companies where noted. Guarantee amounts are maximum gross exposures, not expected losses. The lease-value table is illustrative arithmetic. Research results are historical and come from a stylised portfolio; they are not estimates for any company named in this article.</sub>
