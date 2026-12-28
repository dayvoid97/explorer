---
date: '12/27/2026'
title: 'Calm on the Surface: The Chip Export Law and the Risk Indexes Hide'
subtitle: 'A market can look calm and be anything but. This article explains why the usual risk gauges missed what was happening, using my research on clustered tail episodes.'
categories:
  [
    'Semiconductors',
    'Export Controls',
    'Tail Risk',
    'Nvidia',
    'VIX',
    'US-China Trade',
    'S&P Ratings',
    'Volatility',
    'Quantitative Research',
    'SSRN',
    'Signals',
    'wall street',
  ]
image: '/calm-on-the-surface-chip-export-law-tail-risk/hero_nvidia_capitol_headquarters.jpg'
author: 'Niraj Neupane'
---

![Photo illustration in three panels: an Nvidia chip on a circuit board, the US Capitol at sunset and a glass building with the Nvidia logo](/calm-on-the-surface-chip-export-law-tail-risk/hero_nvidia_capitol_headquarters.jpg)

*MARKETS · SEMICONDUCTORS · EXPORT CONTROLS · TAIL RISK · RESEARCH*

Wall Street rallied into Christmas. The S&P 500 gained 1.8% and the VIX fell to its lowest level since September. Underneath, Congress passed the most sweeping chip export bill in years by a combined vote with no dissent, S&P cut Nvidia's credit rating, and the chip index fell 4.4%. A market can look calm and be anything but. This article explains why the usual risk gauges missed what was happening, using my research on clustered tail episodes.

**By Niraj Neupane, CA (ICAI)**
*Quantitative Researcher, Korvane · Financial Economist, Calderyn Institute · Founder, Wall Street Feed*

---

## The week by the numbers

| Measure | Level, Dec 24 | Week |
|---|---|---|
| S&P 500 | 7,430.93 | +1.78% |
| Dow Jones Industrial Average | 50,539.15 | +1.95% |
| Nasdaq Composite | 25,187.15 | +1.20% |
| Russell 2000 | 2,701.40 | +0.53% |
| PHLX Semiconductor Index (SOX) | — | **−4.4%** |
| SOX on Tuesday, Dec 22 | 9,662.64 | −4.57% on the day |
| VIX | 14.83 | −5.4%; down 42% from 25.40 on Dec 15 |
| House vote on the Export Controls Modernization Act | 331–0 | Senate: unanimous consent |
| Nvidia, S&P long-term credit rating | AA− | Cut from AA; outlook negative |
| Nvidia share price, Dec 22 | $134.93 | −4.6% on the day; 43.6% below its October record |
| Core PCE inflation, November | 3.4% y/y | Highest since November 2023 |
| 10-year Treasury yield | ≈5.03% | Above 5% again |

> **What happened.** On December 20 and 21, Congress sent the Export Controls Modernization Act of 2026 to the President with no votes against it. Chip stocks fell for two sessions, and on December 22 S&P downgraded Nvidia, citing governance failures and export-control investigations. The US and China then extended their trade truce to July 10, 2027, and on Christmas Eve the President said he would sign the bill. The broad market finished its second straight weekly gain. Semiconductors finished down.

---

### What's in this report

- [The week by the numbers](#the-week-by-the-numbers)
- [1. Two markets in one week](#1-two-markets-in-one-week)
- [2. The law: what the Export Controls Modernization Act actually does](#2-the-law-what-the-export-controls-modernization-act-actually-does)
- [3. Nvidia: smaller China exposure, larger governance discount](#3-nvidia-smaller-china-exposure-larger-governance-discount)
- [4. An accountant's reading: where export controls show up in the accounts](#4-an-accountants-reading-where-export-controls-show-up-in-the-accounts)
- [5. Why the dashboard stayed green: volatility was concentrated and clustered](#5-why-the-dashboard-stayed-green-volatility-was-concentrated-and-clustered)
  - [Chips have been more volatile than in 2008](#chips-have-been-more-volatile-than-in-2008)
  - [The large moves came in clusters](#the-large-moves-came-in-clusters)
  - [The gap between implied and realised risk](#the-gap-between-implied-and-realised-risk)
- [6. What the research says: episodes, not observations](#6-what-the-research-says-episodes-not-observations)
  - [Finding 1: clustering can triple episode risk while VaR and ES stay flat](#finding-1-clustering-can-triple-episode-risk-while-var-and-es-stay-flat)
  - [Finding 2: VaR, ES and episode risk can rank the same scenarios differently](#finding-2-var-es-and-episode-risk-can-rank-the-same-scenarios-differently)
  - [Applying this to the chip sector](#applying-this-to-the-chip-sector)
  - [Finding 3: one calibration for two regimes is wrong in both](#finding-3-one-calibration-for-two-regimes-is-wrong-in-both)
- [7. The case against my reading](#7-the-case-against-my-reading)
- [8. What to watch](#8-what-to-watch)
- [The bottom line](#the-bottom-line)
  - [Your take](#your-take)
  - [About the author](#about-the-author)
  - [Sources](#sources)

---

## 1. Two markets in one week

![Two charts: weekly gains of 1.95% for the Dow, 1.78% for the S&P 500, 1.20% for the Nasdaq and 0.53% for the Russell 2000 against a 4.4% fall in the Philadelphia Semiconductor Index, and the VIX falling from 25.40 on December 15 to 14.83 on December 24](/calm-on-the-surface-chip-export-law-tail-risk/fig1_two_markets.png)

On the surface, this was a quiet holiday week. All four major indexes rose. The Dow led with 1.95%. The Cboe Volatility Index, the market's best-known fear gauge, closed Christmas Eve at 14.83, its lowest close since September 22. It had been 25.40 on December 15. A fall of 42% in seven sessions is the kind of move that makes a risk dashboard turn green.

Underneath, the semiconductor sector had one of its harder weeks of the quarter. The Philadelphia Semiconductor Index (SOX), which tracks 30 of the largest US-listed chip companies, fell 4.4%. On Tuesday alone it lost 4.57% to 9,662.64, its second straight decline. Coherent fell 12.6%, Lumentum 8.1%, Marvell 7.6%, AMD 5.8% and Nvidia 4.6% that day.

The gap between the two is 6.2 percentage points in a four-day week. The broad indexes rose **despite** a sharp fall in the sector that has driven most of this market's gains for two years.

![Wall Street Feed Week in Review graphic for Christmas week 2026: index gains and five market developments, including a 4.4% weekly fall in the Philadelphia Semiconductor Index](/calm-on-the-surface-chip-export-law-tail-risk/wsf_week_in_review_dec21-24.jpg)

That gap is the subject of this article. A risk gauge built on the whole market, such as the VIX or a portfolio Value-at-Risk at index level, measured this week as calm. For anyone with concentrated exposure to semiconductors, it was not. Both readings were correct, and both were incomplete.

---

## 2. The law: what the Export Controls Modernization Act actually does

![The US Capitol building under a blue sky](/calm-on-the-surface-chip-export-law-tail-risk/photo_us_capitol.jpg)

The bill, S. 6088, combines six separate export-control bills into one package. The Senate passed it by unanimous consent on Sunday, December 20, and the House passed it 331–0 the next day. Senate Democratic leader Chuck Schumer called it the most sweeping export-control effort ever.

Based on the summary by Covington & Burling's Global Policy Watch, the main provisions are:

| Provision | What it does |
|---|---|
| **AI OVERWATCH Act: two tiers of chips** | "Restricted" chips are those with total processing performance of 21,000 or more, or memory bandwidth of 6,500 GB/s or more. Licences to entities in a country of concern carry a **presumption of denial**. Licences are banned outright for entities headquartered in, or owned by, a Chinese military company. |
| **Specific licences only** | Each export needs its own licence rather than a general authorisation. |
| **Remote access** | The Commerce Department's Bureau of Industry and Security (BIS) must issue rules within 60 days requiring licences for **cloud access** by persons in a country of concern. |
| **MATCH Act: chipmaking equipment** | Commerce and State must press allies to control advanced chipmaking tools; BIS must impose its own controls where allies do not. |
| **Chip Security Act** | Manufacturers must build in mechanisms that show "with significant confidence" that chips have not been diverted, including location verification. |
| **Penalties** | Maximum civil penalties rise from $300,000 to $1.2 million, or from twice to four times the transaction value. |
| **Statute of limitations** | Extended to 10 years for export-control violations. |
| **BLADE Act** | Creates an "AI Model Extraction Attackers List" for those attempting to copy US AI models at industrial scale. |

Some early reports described the top tier as an outright ban on Blackwell-class sales to China. The enacted text, as summarised by Covington, uses a presumption of denial, which earlier drafts had framed as a ban. In practice, the difference may be small, but it matters for how much discretion the executive branch keeps.

**The political path was unusual.** On December 23 the President had not said whether he would sign. He told the *Wall Street Journal* the bill would send chip stocks "down very substantially." On Christmas Eve he told NBC News: *"I think it's a bill that can cause lots of problems, but I'm going to sign it. I'm not going to do a veto."* With a 331–0 House vote and a unanimous Senate, a veto would very likely have been overridden. CNBC reported that the 10-day signing window runs to January 1, 2027.

![US and Chinese flags flying side by side in front of a container port](/calm-on-the-surface-chip-export-law-tail-risk/photo_us_china_flags_port.jpg)

**Two forces now pull in opposite directions.** The day before the President's statement, Treasury Secretary Scott Bessent and US Trade Representative Jamieson Greer announced that the trade truce agreed in Busan, which had been due to expire on January 10, would be extended to **July 10, 2027**. China's Commerce Ministry confirmed the extension. But Beijing also said it would take "resolute countermeasures" if the chip bill becomes law. The tariff truce has been extended; the technology dispute has not been resolved, and the export controls sit outside the truce.

---

## 3. Nvidia: smaller China exposure, larger governance discount

![Aerial view of Nvidia headquarters in Santa Clara, California](/calm-on-the-surface-chip-export-law-tail-risk/photo_nvidia_headquarters.jpg)

![Two charts: Nvidia revenue of $115.84 billion in the quarter to October 25, of which $11.05 billion or 9.5% came from customers in China and Hong Kong, and its share price at $243.37 at the October peak, $141.44 on December 21 and $134.93 on December 22](/calm-on-the-surface-chip-export-law-tail-risk/fig5_nvidia_china.png)

Two separate pieces of bad news reached Nvidia on the same day.

**The rating.** On December 22, S&P Global Ratings cut Nvidia's long-term issuer credit rating one notch, from AA to **AA−**, with a **negative outlook**. S&P lowered its assessment of the company's management and governance from neutral to "moderately negative", citing disclosed material weaknesses in internal controls, deficiencies in executive oversight and ongoing investigations into possible export-control violations. It kept the short-term rating at A-1+ and said the company's business and financial fundamentals remain strong.

This downgrade is not about debt capacity. AA− is still the fourth-highest grade on S&P's scale, and Nvidia holds more cash than debt. It is about **governance risk becoming a credit factor**, which follows directly from the control failures this column covered three weeks ago. S&P said the outlook could return to stable if the investigations end without materially damaging findings. Otherwise, another downgrade is possible.

**The law.** The direct revenue effect of the bill is smaller than the share-price reaction suggests. According to Nvidia's latest 10-Q, revenue from customers headquartered in China and Hong Kong was $11.05 billion in the quarter to October 25, out of total revenue of $115.84 billion, or about 9.5%. More importantly, Nvidia's current quarterly guidance of $130 billion already assumes **no** data-center compute revenue from China.

So why did the stock fall 4.6% on Tuesday, to $134.93? Because the market prices more than the next quarter. The law makes the loss of China's data-center market look **permanent** rather than temporary. It extends controls to cloud access and to chipmaking equipment. It raises penalties for a company already under investigation. And with control of both chambers of Congress changing in January, incoming leaders have said they want to go further. The fall reflected a lower value for the option that China might reopen, not this quarter's revenue.

The stock recovered most of Tuesday's loss by Christmas Eve, trading back above $141. Nvidia remains well below its October 6 record close.

---

## 4. An accountant's reading: where export controls show up in the accounts

![Close-up of a semiconductor chip on a blue-lit circuit board](/calm-on-the-surface-chip-export-law-tail-risk/photo_chip_closeup_blue.jpg)

As a CA, I would point investors to four places in the financial statements where a law like this eventually appears, often quarters after the headline.

1. **Inventory (ASC 330).** Chips designed for a market that is closed must be written down to net realisable value. This is not hypothetical: Nvidia took a $4.5 billion charge in the first quarter of fiscal 2026 when H20 exports to China were restricted.
2. **Purchase commitments.** Firm commitments to buy wafers and capacity for products that can no longer be sold can create losses that must be recognised before the products exist. Nvidia's latest filing lists about $390 billion of supply and capacity commitments.
3. **Contingent liabilities (ASC 450).** Higher civil penalties (up to four times the transaction value) and a 10-year statute of limitations raise the potential cost of any past violation. For a company that is already under investigation, that is a disclosure question for every quarter until the matters are closed.
4. **Concentration and segment disclosures.** The share of revenue tied to China, and to the cloud customers who serve China-linked users, becomes a risk-factor and concentration disclosure, not just a sales statistic.

None of these is likely to be material this quarter. All of them are why a one-day share-price fall can understate or overstate the eventual accounting effect.

---

## 5. Why the dashboard stayed green: volatility was concentrated and clustered

![An advanced processor mounted on a circuit board](/calm-on-the-surface-chip-export-law-tail-risk/photo_chip_processor.jpg)

The more interesting question for a risk manager is not why chips fell. It is why the standard measures of risk barely noticed.

### Chips have been more volatile than in 2008

![Two charts: days with a 5% or larger move in the PHLX Semiconductor Index, at 64 in 2000, 66 in 2001, 56 in 2002, 23 in 2008 and 33 in 2026, and the average daily move, at 1.69% in 2025, 2.20% in 2008 and 2.60% in 2026](/calm-on-the-surface-chip-export-law-tail-risk/fig3_five_percent_days.png)

Through December 22, the SOX closed up or down 5% or more on **33 of 245 trading days** in 2026, 18 up and 15 down. In all of 2008, it did so on 23 days. This is the highest count since 2002, the end of the dot-com bust. The index's average daily move this year is 2.60%, against 2.20% in 2008 and 1.69% in 2025. The SOX has had three daily losses greater than 10% in 2026. It had none in 2008.

And yet the index is **up** 36.4% for the year to December 22, and 34% below its June 22 record. It has been a year of enormous gains and enormous losses at the same time.

### The large moves came in clusters

![Chart of selected large daily moves in the PHLX Semiconductor Index in 2026, from a 12.25% fall on November 5 to a 14.03% rise on November 23, with November marked as having seven 5% days](/calm-on-the-surface-chip-export-law-tail-risk/fig2_sox_extreme_days.png)

The large days were not spread evenly through the year. June had nine 5% days, including a 10.26% fall on June 5. November had seven, including falls of 12.25% on November 5 and 10.73% on November 20, a 14.03% rise on November 23 when Nvidia's chief executive was reinstated, and a 7.88% fall the next day. December added a 6.40% fall on December 4, gains of 5.99% and 8.65% on December 16 and 17, and this week's 4.57% fall.

Extreme moves arriving in bunches is the definition of **volatility clustering**, and it is the feature of financial returns that marginal risk measures handle worst.

### The gap between implied and realised risk

![Bar chart of annualised volatility: the VIX at 14.83 on December 24, and approximate realised volatility for the chip index of 34% in 2025, 44% in 2008 and 52% in 2026](/calm-on-the-surface-chip-export-law-tail-risk/fig4_implied_vs_realised.png)

A rough comparison makes the point. If daily returns were normally distributed, an average absolute daily move of 2.60% would correspond to an annualised volatility of about **52%** for the chip index in 2026 (σ ≈ mean absolute move ÷ 0.798 × √252). That compares with about 44% for 2008 and 34% for 2025 on the same method. The VIX, which measures the S&P 500's expected volatility over the next 30 days, closed the week at **14.83**.

These are not like-for-like numbers. One is realised volatility of a sector over a year; the other is implied volatility of the whole market over the next month. The normal approximation also understates fat tails. But the order of magnitude is the message: **the market-wide gauge is reading roughly a third of the volatility that a concentrated chip exposure has actually experienced this year.**

The VIX is low partly because the rest of the market has been calm, and partly because semiconductors' swings this week offset gains elsewhere. Diversification at index level is real. It does not help an investor, fund or lender whose exposure is concentrated in the sector that is moving.

---

## 6. What the research says: episodes, not observations

This is the problem my research on **Tail Episode Risk (TER)** and **Conditional Tail Episode Risk (CTER)** was designed to address (SSRN 7502499).

Value-at-Risk and Expected Shortfall describe the **marginal** distribution of losses: how large a bad day can be. They say nothing about how bad days are **organised in time**. Consider two loss paths with a threshold of 2:

- Path A: 4, 0, 4, 0, 4, 0
- Path B: 4, 4, 4, 0, 0, 0

Both contain the same three losses of 4 and three zeros, so they have identical VaR and ES. But Path A is three isolated shocks; Path B is one continuous episode. Any investor who has lived through Path B knows it is worse: losses compound, margin calls arrive together, and liquidity disappears when it is most needed.

TER measures the upper tail of the **worst contiguous episode** of threshold exceedances over a horizon. CTER splits that risk into two questions: how likely is the market to enter an extreme-loss episode, and, if it does, how severe could the episode become?

### Finding 1: clustering can triple episode risk while VaR and ES stay flat

![Line chart: as serial dependence of losses rises from 0 to 0.9, 95% VaR and ES stay almost flat while 99% Tail Episode Risk climbs from 1.51 to 4.54](/calm-on-the-surface-chip-export-law-tail-risk/fig6_ter_clustering.png)

In a controlled experiment, the marginal distribution of returns is held fixed and only the serial dependence of losses (ρ) is changed. As ρ rises from 0 to 0.9:

- 95% VaR moves from 1.63 to 1.67, and 95% ES from 2.06 to 2.09. Both are essentially unchanged.
- **TER at the 99% level rises from 1.51 to 4.54, a threefold increase.**

The same pattern holds with fat-tailed Student-t innovations, where TER99 rises from 3.1 to 5.3. The conclusion in the paper is direct: temporal dependence can materially raise episode risk without proportionally raising marginal VaR or ES.

### Finding 2: VaR, ES and episode risk can rank the same scenarios differently

![Bar chart of VaR, ES and worst episode severity for three stress paths: tail thickening 6.00, 6.00 and 3.50; liquidity collapse 3.50, 3.50 and 12.00; volatility explosion 6.42, 7.68 and 25.62](/calm-on-the-surface-chip-export-law-tail-risk/fig7_adversarial_paths.png)

The paper also builds 60-day stress paths under a fixed threshold.

- **Tail thickening** (several large but separated spikes) has the highest VaR and ES (6.00 each), but its worst episode is small (3.50).
- **Liquidity collapse** (a sustained run of moderate losses) has lower VaR and ES (3.50), but a much larger worst episode (12.00).
- **Volatility explosion** (a cluster of large losses) is severe on all measures, but especially on episode severity (25.62).

VaR and ES say the scattered-spike scenario is riskier than the sustained run. Episode risk says the opposite. They are measuring different dimensions of stress, and a risk process that looks only at the first will misjudge the second.

### Applying this to the chip sector

The SOX's year looks like the "volatility explosion" and "tail thickening" scenarios at once: frequent large moves in both directions, concentrated in a few months. A VaR model fitted to the sector's full-year distribution will capture the size of a bad day. It will not capture that bad days arrived in bunches of three and four, which is what drives forced selling, margin calls and risk-limit breaches.

At index level, the picture is different again. My companion paper on **Systemic Tail Episode Risk (STER)** (SSRN 7534899) adds a **breadth gate**: an episode counts as systemic only when many markets breach their tails at the same time. By that standard, this week was **not** a systemic episode. Chips fell while the rest of the market rose, so breadth was low. That is exactly why the VIX fell. The distinction matters: a concentrated, persistent sector episode and a broad systemic episode need different responses, and measures that blend the two will get both wrong.

I want to be precise about what the research does and does not show. The CTER paper also finds, across six markets from 2000 to 2026, that adding conditioning variables does **not** systematically improve out-of-sample forecasts of episode risk. TER captures information that VaR and ES do not; that is not the same as predicting the next episode. Its main use is in measurement, stress testing and validation, not market timing.

### Finding 3: one calibration for two regimes is wrong in both

![Bar chart of coverage ratios for the S&P 500 at the 97.5% level: regime-blind calibration at 1.11 in calm and 0.49 in stress, RACC at 1.01 and 1.07](/calm-on-the-surface-chip-export-law-tail-risk/fig8_regime_blind_vs_racc.png)

The final link is calibration. In *Taming the Tail* (SSRN 7738181), I show that a risk model calibrated with one pooled sample across calm and stressed periods is mis-sized in **both**. On the S&P 500 at the 97.5% level, a regime-blind conformal calibration breaches 1.11 times its target in calm periods (too little protection) and only 0.49 times its target in stress (too much reserve, which is costly in its own way). Regime-adaptive conformal calibration (RACC), which keeps separate calm and stress pools, brings both to about 1.0 (1.01 and 1.07).

A chip-heavy portfolio in 2026 has spent much of the year switching between regimes at short notice. A single calibration window will always be wrong for whichever regime it is not in.

---

## 7. The case against my reading

**The market may simply be right.** The trade truce was extended, Nvidia's guidance already excludes China, and the stock recovered most of Tuesday's loss. A low VIX may correctly reflect that the worst outcomes became less likely this week.

**The bill could be implemented flexibly.** A presumption of denial is not a ban. The executive branch keeps discretion over licences, and lower-performance chips remain licensable.

**Annual volatility is not this week's volatility.** My 52% estimate uses the year's average daily move. The VIX looks forward 30 days. A calm January is possible, and the comparison is illustrative, not a forecast.

**Chips are up for the year.** The SOX was up 36.4% for 2026 as of December 22. Volatility in both directions has been rewarded, not only punished.

**The research has limits.** TER and CTER measure the structure of risk; the CTER paper reports that conditioning does not systematically improve forecasts. And the clustering experiment uses simulated data, not this week's prices.

My view is that each point is fair. But none of them changes the central observation: a calm index can coexist with a highly volatile, clustered sector, and the standard gauges are built to see the first, not the second.

---

## 8. What to watch

![A US flag flying over cranes and stacked containers at a container port](/calm-on-the-surface-chip-export-law-tail-risk/photo_us_port_containers.jpg)

| Event | Date | Why it matters |
|---|---|---|
| **Signature of the Export Controls Modernization Act** | By Jan 1, 2027 (reported deadline) | Formal start of the new regime |
| **China's response** | After signing | Whether "resolute countermeasures" affect rare earths, licences or the truce |
| **BIS remote-access rules** | Within 60 days of enactment | Whether cloud access to restricted chips from China is shut |
| **FOMC decision** | Jan 27, 2027 | Markets price high odds of another hike, with core PCE at 3.4% |
| **December PCE and Q4 GDP (advance)** | Jan 28, 2027 | Inflation trend and the strength of AI investment |
| **Nvidia investigations and remediation** | Ongoing | The trigger for S&P's next rating decision |
| **SOX against the June record** | Ongoing | Whether the December rebound holds |

---

## The bottom line

This week looked calm. It was calm for the market as a whole, and it was not calm for the sector that has done most of the market's work.

Congress unanimously turned America's approach to AI chips from a policy into a law. S&P made Nvidia's governance problem a credit problem. The chip index fell 4.4% while the S&P 500 rose 1.8% and the VIX dropped below 15.

My research makes a simple point that this week illustrated well: **risk is not only how large a bad day can be, but how bad days are arranged.** Clustered losses can triple episode risk while VaR and ES barely move, and a calibration that mixes calm and stress is wrong in both. Diversified index measures will keep reporting calm until breadth widens. By then, concentrated portfolios will already have lived through the episode.

> **A low VIX tells you the market is calm on average. It does not tell you where the storm is.**

---

### Your take

Is a 14.8 VIX a sign that the export-control risk is fully priced, or a sign that index-level gauges are blind to where the risk sits? Share your view in the comments.

---

> **Read the research**
>
> **Conditional Tail Episode Risk: A Path-Dependent Framework for Extreme-Loss Episodes Beyond VaR and ES**
> [papers.ssrn.com/sol3/papers.cfm?abstract_id=7502499](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7502499) · Code: [github.com/nirajneupane17/conditional-tail-episode-risk](https://github.com/nirajneupane17/conditional-tail-episode-risk)
>
> **Systemic Tail Episode Risk: Persistence and Cumulative Severity of Synchronized Extreme-Loss Episodes Across Markets**
> [papers.ssrn.com/sol3/papers.cfm?abstract_id=7534899](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7534899) · Code: [github.com/nirajneupane17/systemic-tail-episode-risk](https://github.com/nirajneupane17/systemic-tail-episode-risk)
>
> **Taming the Tail: Regime-Adaptive Conformal Calibration of Value-at-Risk and Expected Shortfall**
> [papers.ssrn.com/sol3/papers.cfm?abstract_id=7738181](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7738181)
>
> **When Exposure Lies: Regime-Conditional Wrong-Way Risk** · [SSRN 7770459](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7770459)
> **When the Tail Lies Too** · [SSRN 7689721](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7689721)
> **When Backtests Lie** · [SSRN 7652318](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7652318)
>
> **All papers:** [SSRN author page](https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=12339168)

---

### About the author

**Niraj Neupane, CA (ICAI)**, is a Quantitative Researcher at **Korvane**, a Financial Economist at **Calderyn Institute**, and the founder of **Wall Street Feed**. His research covers Value-at-Risk, Expected Shortfall, path-dependent tail risk, counterparty credit exposure and the validation of AI risk models, and is published on SSRN.

[LinkedIn](https://www.linkedin.com/in/nirajneupane17/) · [GitHub](https://github.com/nirajneupane17) · [SSRN](https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=12339168)

*Views expressed are the author's own and are not investment advice.*

*Not Financial Gurkha views. Views of the author.*

---

### Sources

**Markets**

- [AP via La Nación, How major US stock indexes fared Thursday 12/24/2026](https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-12242026-nid24122026/)
- [Kalkine, Why did the S&P 500 post a second straight weekly gain of 1.78% before Christmas (VIX, SOX week)](https://kalkine.com/news/general-news/why-did-the-sp-500-post-a-second-straight-weekly-gain-of-178-before-christmas)
- [CoinPaper, S&P 500 gains 1.8% this week as chip stocks lose 4.4%](https://coinpaper.com/41229/stock-market-today-s-and-p-500-gains-1-8-this-week-as-chip-stocks-lose-4-4)
- [Kalkine, SOX falls 4.57% on Dec 22 (constituent moves)](https://kalkine.com.au/news/technology/why-are-chip-stocks-tumbling-as-the-ai-export-bill-heads-to-the-president-and-vaneck-semiconductor-etf-nasdaqsmh-falls)
- [24/7 Wall St., Chip stocks have swung 5% or more in a day 33 times in 2026](https://247wallst.com/investing/2026/12/23/chip-stocks-have-swung-5-or-more-in-a-day-33-times-in-2026-in-2008-it-happened-23-times/)
- [24/7 Wall St., SOX falls 6.4% a day after topping 10,000](https://247wallst.com/investing/2026/12/05/chip-stocks-plunge-as-the-sox-falls-6-4-a-day-after-topping-10000/)
- [Kalkine, SOX rises 5.99% on Dec 16](https://kalkine.com.au/news/technology/what-drove-every-one-of-the-30-chip-index-members-higher-by-599-and-how-does-ishares-semiconductor-etf-nasdaqsoxx-fit-into-it)
- [Briefs, Treasury yields](https://www.briefs.co/news/treasuries-steady-as-investors-chew-on-hotter-than-expected/)
- [StockAnalysis, US PCE inflation, November 2026](https://stockanalysis.com/news/us-pce-inflation-november-2026/)

**The law and the truce**

- [Covington & Burling, Global Policy Watch, Congress passes tighter chip export controls](https://www.globalpolicywatch.com/2026/12/congress-passes-tighter-chip-export-controls-in-final-hours-of-119th-congress/)
- [ABC News, Trump says he'll sign chip export control bill](https://abcnews.com/Politics/trump-hell-sign-chip-export-control-bill-congress/story?id=139175009)
- [The Washington Times, Trump to sign AI chip export ban despite fears of renewed trade war](https://www.washingtontimes.com/news/2026/dec/24/trump-sign-ai-chip-export-ban-despite-fears-renewed-trade-war-china/)
- [Daily Caller, Trump noncommittal on signing (WSJ quote)](https://dailycaller.com/2026/12/23/trump-noncommittal-signing-ai-chip-export-bill-passed-unanimously-congress)
- [Legis1, signing deadline (citing CNBC)](https://legis1.com/news/chip-export-bill-trump-weighs-after-congress)
- [Tech Times, Trump will sign AI chip export law](https://www.techtimes.com/articles/332988/20261225/trump-will-sign-ai-chip-export-law-china-truce-extension-leaves-curbs-outside-deal.htm)
- [Al Jazeera, US and China extend trade truce by 6 months](https://aljazeera.com/economy/2026/12/24/us-and-china-extend-trade-truce-by-6-months-trump-administration-says)
- [StockAnalysis, US and China push trade truce deadline to July 10](https://stockanalysis.com/news/us-china-extend-trade-truce-july-2027/)
- [Kalkine, TSMC and China's response](https://kalkine.com/news/technology/how-taiwan-semiconductor-nysetsm-recovered-an-early-slide-as-chip-export-fears-eased-by-mid-afternoon)

**Nvidia**

- [S&P Global Ratings via Newsquawk, NVIDIA rating lowered to AA−](https://www.newsquawk.com/headlines/sp-downgrades-nvidia-nvda-to-aa--outlook-negative)
- [StockAnalysis, S&P cuts Nvidia from AA to AA−](https://stockanalysis.com/news/nvidia-credit-rating-cut-sp-aa-minus/)
- [24/7 Wall St., S&P just cut Nvidia's credit rating (share prices)](https://247wallst.com/investing/2026/12/23/sp-just-cut-nvidias-credit-rating-and-its-not-about-the-money/)
- [NiftyTrader, Nvidia 10-Q revenue by region](https://www.niftytrader.in/markets/nvidia-shares-surge-11-75-china-chip-hopes/)
- [investingLive, Nvidia shares fall as Congress tightens export controls (guidance excludes China)](https://investinglive.com/education/nvidia-shares-fall-as-congress-tightens-chip-export-controls-key-technical-support-is-holding-for-now/)
- [Yahoo Finance, Nvidia's $4.5 billion H20 charge](https://finance.yahoo.com/news/bank-america-resets-nvidia-stock-043300205.html)

**Research and standards**

- Neupane, N. (2026). Conditional Tail Episode Risk. SSRN 7502499.
- Neupane, N. (2026). Systemic Tail Episode Risk. SSRN 7534899.
- Neupane, N. (2026). Taming the Tail: Regime-Adaptive Conformal Calibration of VaR and ES. SSRN 7738181.
- FASB ASC 330, Inventory; ASC 450, Contingencies.

<sub>Weekly index changes are through the Dec 24 close; markets were closed Dec 25. The SOX weekly change is as reported. Realised-volatility figures for the SOX are approximations from reported average daily moves under a normal assumption and are not directly comparable with the VIX. Bill provisions follow the Covington summary of the enacted text; implementing rules have not yet been issued. Research results come from the cited papers and use simulated or historical data; they are not forecasts for any company named in this article.</sub>
