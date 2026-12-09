# Meta Ads Delivery Algorithm & Platform Changes, 2025 to November 2026

Research date: 2026-11-30. Labels used in these notes:
- **[CONFIRMED-META]**: Meta earnings call, SEC filing, Meta for Business, Engineering at Meta or Meta developer docs. Every performance number below is Meta's own; none has been independently audited.
- **[TRADE/INTERPRETATION]**: trade press, agency blogs or analysts.
- **[BACKGROUND 2024-2025]**: older context.

Primary transcripts used, all read in full as text:
- Q3 2025 call (Oct 29, 2025): https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf
- Q4 2025 call (late Jan 2026): https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf
- Q1 2026 call (Apr 29, 2026): https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf
- Q2 2026 call (Jul 29, 2026): https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf
- Q3 2026 call (Oct 21, 2026): https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf

---

## 1. Delivery and ranking AI: Andromeda, GEM, Lattice, sequence learning, Adaptive Ranking, Meta Generative Recommender

### Takeaway
Meta's ad delivery is now a stack of very large models:
- **Andromeda** does retrieval, meaning it picks the candidate ads.
- **GEM** is the large foundation model behind ranking. It is distilled into smaller run-time models.
- **Lattice** is the effort to merge hundreds of small models into a few large ones.
- **Sequence learning** reads long histories of user behaviour.
- **Adaptive Ranking Model** spends more compute at serving time when a conversion is likely.
- **Meta Generative Recommender** (Q2 2026) uses LLMs to generate ad candidates instead of scoring each one, starting with retrieval.

Meta reports gains of about 1% to 16% per launch in each quarter. None of these systems has an advertiser setting. They act through broad, automated (Advantage+) delivery and through the size and variety of the creative pool.

### Cited Findings

**Andromeda (ad retrieval)**
- [BACKGROUND 2024-2025] Andromeda was introduced in a Dec 2, 2024 engineering post. At launch Meta reported a 6% recall improvement and an 8% ads quality improvement on selected segments — [PPC Land summary of Meta posts](https://ppc.land/meta-says-andromeda-lifted-facebook-conversions-2-4-since-2025/)
- [CONFIRMED-META] Q3 2025 (Oct 29, 2025): "We also significantly improved performance of Andromeda in Q3 by combining models across retrieval and early stage ranking into a single model, driving a 14% increase in ads quality on Facebook surfaces." — [Meta Q3 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q4 2025 (Jan 2026): "in Q4 we extended our Andromeda ads retrieval engine so it can now run on Nvidia, AMD, and MTIA. This, along with model innovations, enabled us to nearly triple Andromeda's compute efficiency." — [Meta Q4 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q3 2026 (Oct 21, 2026): "improvements to Andromeda such as scaling model complexity and throughput increased conversions by 1.4% on Facebook." — [Meta Q3 2026 transcript](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META, via trade summary] Engineering at Meta post, Oct 28, 2026. The figures below are as summarized by PPC Land — [PPC Land](https://ppc.land/meta-says-andromeda-lifted-facebook-conversions-2-4-since-2025/)
  - Andromeda has delivered a 2.4% increase in Facebook conversions "since 2025". No baseline or method is given.
  - Production throughput is over 1 billion ads scored per second per GPU server, which Meta calls 100x the Dec 2024 version.
  - The retrieval model is mixture-of-experts and uses about 300x fewer inference FLOPs than the 2024 model.
  - The candidate pool has grown because gen-AI creative tools added "hundreds of millions of ads".
- [TRADE/INTERPRETATION] PPC Land points out that advertisers have no Andromeda setting or report, and that Meta has never published a rollout date for it — [PPC Land](https://ppc.land/meta-says-andromeda-lifted-facebook-conversions-2-4-since-2025/)

**GEM (Generative Ads Recommendation Model)**
- [BACKGROUND 2025] Meta's Nov 10, 2025 GEM engineering post reported that GEM's Q2 2025 launch lifted ad conversions 5% on Instagram and 3% on Facebook Feed. Zuckerberg cited similar numbers on the July 2025 call. Source: [PPC Land GEM article](https://ppc.land/meta-says-its-gem-ads-model-lifted-conversions-18-9-across-its-apps/), with the 5%/3% figures per search summaries of the Nov 2025 post.
- [CONFIRMED-META] Q4 2025 (Jan 2026):
  - "In Q4, we doubled the number of GPUs we used to train our GEM model for ads ranking. We also adopted a new sequence learning model architecture... The GEM and sequence learning improvements together drove a 3.5% lift in ad clicks on Facebook and a more than 1% gain in conversions on Instagram in Q4."
  - Susan Li: "in Q4, we extended GEM to cover Facebook Reels. Now it covers all major surfaces across Facebook and Instagram," and Meta plans to "meaningfully scale up GEM training to an even larger cluster" in 2026.
  - Source: [Meta Q4 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q1 2026 (Apr 29, 2026): "enhancements we made to Lattice's modeling and learning techniques, along with advances in our GEM model architecture, drove a more than 6% increase in conversion rate for landing page view ads." — [Meta Q1 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q2 2026 (Jul 29, 2026): user-understanding models, "Combined with our GEM model for ads ranking and sequence learning... generated an 8.3% increase in ad clicks and a 15.7% uplift in conversions on Facebook." — [Meta Q2 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q3 2026 (Oct 21, 2026): "we expanded our GEM model for ads ranking to additional surfaces, driving a 1.7% increase in conversions for offsite conversion campaigns and a 9.6% increase in app ad conversions." — [Meta Q3 2026 transcript](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META, via trade summary] Engineering at Meta GEM post, Oct 13, 2026 — [PPC Land](https://ppc.land/meta-says-its-gem-ads-model-lifted-conversions-18-9-across-its-apps/)
  - 18.9% conversion improvement and 12% CTR improvement across ad surfaces and objectives. No baseline is given.
  - Over the past year: +5.8% conversions on Facebook, +4.1% on Instagram and +1.6% offsite, all for "targeted users".
  - A new "Kunlun" architecture gives 2x performance at the same compute.
  - GEM is distilled into run-time models through "LoopFM".
  - It is one model trained on data from all surfaces plus offsite conversion and app-install data.
  - The post describes no advertiser opt-in or control.

**Lattice (model consolidation)**
- [CONFIRMED-META] Q3 2025:
  - "In Q3 we rolled out Lattice to app ads, which drove a nearly 3% gain in conversions for that objective."
  - "Since introducing Lattice back in 2023... we have now cut the number of ads ranking and recommendation models by approximately one hundred."
  - Meta expects "to consolidate another two hundred models over the coming years."
  - Source: [Meta Q3 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q4 2025: Meta consolidated Facebook Stories and other surfaces into the overall Facebook model. That change, plus back-end work, "drove a 12% increase in ads quality". "In 2026, we expect to consolidate more models than we had in the prior two years." — [Meta Q4 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q1 2026: Lattice plus GEM produced the +6% landing-page-view conversion rate gain listed above — [Meta Q1 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf)

**Run-time inference models and the Adaptive Ranking Model**
- [CONFIRMED-META] Q3 2025: Meta piloted a new run-time ads ranking model that uses more compute and data. In tests it gave a "more than 2% lift in conversions on Instagram." — [Q3 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q4 2025: a new run-time model launched across Instagram Feed, Stories and Reels, "resulting in a 3% increase in conversion rates." — [Q4 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q1 2026, Adaptive Ranking Model — [Q1 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf)
  - Meta calls it "an LLM-scale ads recommender model that we use for inference". Rollout began in H2 2025.
  - It routes requests to more compute-intensive models "when it determines there is a higher probability of conversion."
  - In Q1 2026 coverage was expanded to offsite conversions, which drove "a 1.6% increase in conversion rates across the major surfaces on Facebook and Instagram."

**Meta Generative Recommender (generative retrieval, new in 2026)**
- [CONFIRMED-META] Q2 2026 (Jul 29, 2026) — [Q2 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf)
  - "we introduced Meta Generative Recommender, a paradigm shift in how our ads system works. Rather than scoring every possible ad individually, we are now using LLMs to reason about ad content and user preferences together, and predict the best ad for each person."
  - The first generative model went into ads retrieval.
  - "Early pilots using LLMs to better understand user preferences drove a 1% increase in app event conversions on Instagram."
- [CONFIRMED-META] Q3 2026 (Oct 21, 2026) — [Q3 2026 transcript](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf)
  - "In Q3, we launched this approach to generative retrieval on Facebook Feed, driving a nearly 2% increase in conversions across targeted segments."
  - Meta also began moving content-understanding models (organic and ads) onto its first-party Muse model family. In offline tests this cut per-unit content-processing costs by more than 80%.
- [CONFIRMED-META] Organic-side parallels from the Q3 2026 call, which matter because ads ride on engagement — [Q3 2026 transcript](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf)
  - A generative retrieval architecture now covers about a quarter of unconnected Feed views and half of Reels views.
  - Nearly 45% of recommended Instagram Reels are under a day old.
  - Instagram Reels now ranks sequences of Reels at once instead of each Reel independently.

**Signals and data inputs**
- [CONFIRMED-META] Q4 2025: incremental attribution, which optimizes for incremental conversions in real time — [Q4 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf)
  - The latest model "is driving a 24% increase in incremental conversions versus our standard attribution model."
  - It reached a "multi-billion dollar annual run-rate just seven months since launching", which puts the launch around mid-2025.
- [BACKGROUND, via trade] Meta began using Meta AI conversation data for ad personalization effective Dec 16, 2025, excluding sensitive categories — [PPC Land](https://ppc.land/meta-says-its-gem-ads-model-lifted-conversions-18-9-across-its-apps/)
- [TRADE/INTERPRETATION] An outside incrementality test from Nov 2025 found Advantage+ generated only 17% of the conversions Meta's attribution reported. This is single-source and the methodology is not given — [PPC Land](https://ppc.land/meta-says-andromeda-lifted-facebook-conversions-2-4-since-2025/)

### Master timeline (cross-cutting, all sections)
| Date | Event | Status |
|---|---|---|
| Dec 2, 2024 | Andromeda retrieval engine announced | BACKGROUND, Meta eng blog |
| Q2 2025 | GEM launched (+5% IG / +3% FB Feed conversions); streamlined Advantage+ Sales/App flow rolled out | BACKGROUND, Meta |
| ~mid-2025 | Incremental attribution launched | CONFIRMED-META (inferred from "seven months since launching" on the Jan 2026 call) |
| Oct 8, 2025 | Marketing API v24.0 blocks new legacy ASC/AAC creation | CONFIRMED-META dev docs, via PPC Land |
| Oct 16, 2025 | Meta announces removal of 7-day view / 28-day view windows from Ads Insights API, effective Jan 12, 2026 | CONFIRMED-META dev blog |
| Oct 29, 2025 | Q3 2025 call: Advantage+ Leads streamlined flow complete; end-to-end run-rate $60B; Andromeda +14% ads quality; Lattice for app ads +3%; Threads ads global in Feed | CONFIRMED-META |
| Dec 16, 2025 | Meta AI chats used for ad personalization | BACKGROUND, via trade |
| Jan 2026 (Q4 call) | GEM covers all major FB/IG surfaces; sequence learning; Andromeda on Nvidia/AMD/MTIA, about 3x efficiency; Threads ads expanding to UK/EU/Brazil; revised EU Less Personalized Ads in Q1 | CONFIRMED-META |
| Jan 12, 2026 | 7d/28d view attribution windows stop returning in API | CONFIRMED-META |
| Feb 2026 | Marketing API v25.0: ASC/AAC creation blocked in v25+; all versions from May 19, 2026 (per trade quoting changelog) | Partly confirmed |
| Feb 27, 2026 | WhatsApp Status ads and Promoted Channels rolling out globally (outside EU) | TRADE (WABetaInfo) |
| Apr 29, 2026 | Q1 call: Lattice+GEM +6% LPV conversion rate; Adaptive Ranking +1.6%; business assistant to all eligible advertisers; Meta ads AI connectors (open beta) | CONFIRMED-META |
| Jul 29, 2026 | Q2 call: Meta Generative Recommender; +15.7% FB conversions; Advantage+ end-to-end run-rate over $75B; Threads global ads expansion complete | CONFIRMED-META |
| ~Aug 19-21, 2026 | Ad-set-level placement exclusions removed (progressive rollout) | TRADE, multiple agency blogs |
| Sep 2026 | Creator Marketing Hub global; Muse for Small Business (Sep 29, trade) | CONFIRMED-META (Hub, Q3 call) / TRADE |
| Oct 6, 2026 | Advertising Week NY: assistant memory live; agentic campaign creation "coming soon"; Ads MCP drafts and approvals; AI audience discovery by year-end | CONFIRMED-META |
| Oct 13, 2026 | GEM engineering post: +18.9% conversions, +12% CTR | CONFIRMED-META (via trade) |
| Oct 19-26, 2026 | Threads becomes a default placement globally | TRADE plus Meta help-page wording |
| Oct 21, 2026 | Q3 call: impressions +10%, price per ad +14%; GEM +1.7% offsite / +9.6% app; Andromeda +1.4%; generative retrieval about +2% | CONFIRMED-META |
| Oct 28, 2026 | Andromeda engineering post: +2.4% FB conversions since 2025 | CONFIRMED-META (via trade) |
| Nov 5, 2026 | Meta pauses new Commercial / Self-Serve / Gen-AI Ad Creative terms (due Nov 20); no new date | TRADE quoting a Meta Help Center notice |

### Inferences
- The direction is clear: Meta is moving from many small, specialized models to a few huge models trained across all surfaces (GEM plus Lattice), and from scoring every ad to generating candidates (Generative Recommender). The practical result is that the system increasingly decides on its own who sees which ad, and where.
- Andromeda's retrieval capacity grew about 100x and it now feeds on "hundreds of millions" of AI-generated ads. Creative variety is therefore the main input an advertiser controls that changes which users an ad gets retrieved for. This matches the industry advice that "creative is the new targeting". That advice is interpretation, but it is consistent with Meta's stated mechanism.
- The gains are all Meta-measured, and many apply only to "targeted segments". Advertisers should expect the improvements to arrive through Advantage+ defaults, and should check them with their own incrementality or lift tests rather than with Meta's attributed numbers.

### Gaps
- I could not reach the primary engineering posts for the Oct 13, 2026 GEM post and the Oct 28, 2026 Andromeda post. Their figures come from PPC Land's summaries.
- Meta has published no Andromeda rollout dates and no Andromeda controls.
- I found no separate 2026 conversion figure for Lattice; it appears only combined with GEM in Q1 2026.
- The Nov 2025 GEM post's figures (+5% IG / +3% FB) are second-hand. I did not read the primary post.

---

## 2. Advantage+ consolidation (2025-2026) and what manual controls remain

### Takeaway
Between Q2 2025 and Q3 2025, Meta made end-to-end automation the default for Sales, App and Leads campaigns. A campaign now counts as "Advantage+" when it has Advantage+ budget, audience and placements all turned on, so it is no longer a separate campaign type.

The legacy ASC/AAC APIs were closed in stages:
- v24, Oct 2025: new legacy campaigns blocked.
- v25, Q1 2026: blocked in v25 and later; trade sources say all API versions from May 19, 2026.

Revenue run-rate through end-to-end Advantage+ grew from $60B (Q3 2025) to over $75B (Q2 2026). In 2026 manual control shrank further:
- Ad-set placement exclusions were removed in Aug 2026.
- Threads became a default placement in Oct 2026.
- The 7-day and 28-day view attribution windows were dropped in Jan 2026.

Manual setup still exists, but mostly as overrides inside the same flow.

### Cited Findings
- [BACKGROUND 2025, via trade] The streamlined Advantage+ creation flow rolled out globally in Q2 2025 — [PPC Land](https://ppc.land/meta-deprecates-legacy-campaign-apis-for-advantage-structure/)
- [CONFIRMED-META] Q3 2025 (Oct 29, 2025) — [Meta Q3 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf)
  - "we completed the roll out of our streamlined campaign creation flow for Advantage+ Lead campaigns, so now advertisers running sales, app or lead campaigns have end-to-end automation turned on from the beginning... automatically choosing criteria like who to show the ads to and where to show them. The annual run-rate of revenue running through our end-to-end automated solutions has now reached $60 billion."
  - Susan Li said automation covers "audience selection, where to show the ad, how the budget gets placed and distributed across ad sets". Lead campaigns using Advantage+ "are seeing a 14% lower cost per lead on average".
  - She also said "A lot of advertisers only use our end-to-end automated solutions for a portion of their campaigns."
- [CONFIRMED-META dev docs, via trade] API timeline — [PPC Land](https://ppc.land/meta-deprecates-legacy-campaign-apis-for-advantage-structure/); [Meta developer docs: Advantage+ Campaign Experience](https://developers.facebook.com/documentation/ads-commerce/marketing-api/advantage-campaigns)
  - Oct 8, 2025: Marketing API v24.0 blocks creation of new legacy Advantage+ Shopping (ASC) and Advantage+ App (AAC) campaigns. Migration APIs open.
  - v25.0 (Q1 2026) blocks ASC/AAC creation in all versions.
  - `existing_customer_budget_percentage` is permanently deprecated in v25.0.
  - The `smart_promotion_type` values AUTOMATED_SHOPPING_ADS and SMART_APP_PROMOTION are deprecated.
  - Un-migrated legacy campaigns are frozen except for migration actions. Legacy campaigns using the existing-customer budget field are paused at v26.0, per the developer docs as summarized in search.
- [TRADE quoting Meta changelog] v25.0 changelog: creation, duplication and updates of legacy ASC/AAC are not allowed from v25.0, "and on all versions from May 19, 2026" — [Showfolk](https://www.showfolk.ai/blog/meta-ads-changes-2026). Social Media Today covered the API update — [Social Media Today](https://www.socialmediatoday.com/news/meta-updates-marketing-api-to-align-with-latest-ad-shifts/812648/)
- [CONFIRMED-META dev docs, via trade] How a campaign earns Advantage+ status. It gets `advantage_state` = ADVANTAGE_PLUS_SALES / _APP / _LEADS only when all three levers are on — [PPC Land](https://ppc.land/meta-deprecates-legacy-campaign-apis-for-advantage-structure/)
  - **Budget:** campaign-level budget, using Lowest Cost, Cost Cap, Bid Cap or Min ROAS.
  - **Audience:** Advantage+ audience with geo only, or individual options with "relaxation" on (Advantage Lookalike, Advantage Custom Audience, Advantage Detailed Targeting).
  - **Placements:** no placement targeting or exclusions at the campaign level.
- [CONFIRMED-META dev docs, via trade] Manual controls that remain under this structure — [PPC Land](https://ppc.land/meta-deprecates-legacy-campaign-apis-for-advantage-structure/)
  - Account-level placement exclusions.
  - Geo-only or individual targeting, at the cost of losing Advantage+ status.
  - Manual (non-catalog) ads.
  - Bid strategies (cost cap, bid cap, min ROAS).
  - For existing-customer caps: two ad sets, one targeting a customer custom audience with relaxation off and one excluding it.
- [CONFIRMED-META] Q2 2026 (Jul 29, 2026) — [Q2 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf)
  - "Our AI-powered Advantage+ end-to-end solutions continued to grow, reaching over $75 billion in annual revenue run-rate this quarter... advertisers who leverage multiple tools see compounding performance gains."
  - Case study: an India apparel SMB moved from manual setup to Advantage+ Sales with Audience, Placements and Budget optimization, and reported +13% incremental purchases and +16% add-to-cart.
- [CONFIRMED-META] Q1 2026: the Value Optimization suite (ROAS / value bidding) run-rate is "now over $20B, more than doubling year-over-year" — [Q1 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Attribution windows. On Jan 12, 2026 the Ads Insights API stopped returning 7-day-view and 28-day-view attribution data, across all API versions. This was announced Oct 16, 2025. 1-day view, 1-day click, 7-day click, 28-day click and 1-day engaged-view remain — [Meta developer blog](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/); [Supermetrics](https://docs.supermetrics.com/docs/facebook-ads-new-historical-limitations-attribution-window-and-metric-removals-january-12-2026)
- [TRADE/INTERPRETATION] Placement exclusions removed at the ad-set level. Notices went out around Aug 19-21, 2026: excluding placements, platforms, devices and operating systems "will no longer be available at the ad set level". Account-level controls remain. Placement value rules can lower bids, but by at most 90% — [The Social Shepherd](https://thesocialshepherd.ca/meta-removed-ad-placement-controls-what-to-do/); [Common Thread Collective](https://commonthreadco.com/blogs/coachs-corner/meta-is-removing-ad-placement-controls-what-ecommerce-brands-must-do-before-q4). One source says Meta had not announced the removal publicly.
- [TRADE/INTERPRETATION] One agency blog says that from Oct 2026, Sales, Leads, Engagement and App campaigns lose manual placement selection while Awareness and Traffic keep it. Single source, unverified — [Growth-onomics](https://growth-onomics.com/meta-advantage-plus-placements-2026-changes/)
- [CONFIRMED-META] Customer Lifecycle Strategy (Oct 6, 2026) — [Meta for Business, Advertising Week NY 2026](https://business.meta.com/news/advertising-week-new-york-2026/)
  - Acquisition recommendations that exclude existing customers are "now available to all advertisers."
  - Excluding existing customers with a single Audience Label is in testing.
- [TRADE] Exclusion-only custom audiences launched around Aug 10, 2026. They permanently suppress specified groups across FB, IG and Audience Network — [Common Thread Collective 2026 tracker](https://commonthreadco.com/blogs/coachs-corner/meta-ads-changes-2026)
- [TRADE] Other 2026 defaults reported by the same tracker — [Common Thread Collective](https://commonthreadco.com/blogs/coachs-corner/meta-ads-changes-2026)
  - Jul 27: Advantage+ Creative rewrites text in images by default.
  - Aug 26: Creative Diversity score added.
  - Aug 27: Messenger Stories placement removed.
  - Oct 28: auto-enabled product browsing on existing ads (opt-out available) and creative-level performance breakdowns.
  - Nov 12: on-device pixel measurement.
- [TRADE/INTERPRETATION] Meta's own benchmark claims for Advantage+ Sales vs manual vary between sources: "+32% ROAS / -17% CPA" in one, "+22% ROAS" in another. Agencies say manual setups still win for very low budgets and strict reach goals, and survive mainly as retargeting or exclusion layers — [Search summary of commonthreadco / ad-times / r2clickthrough](https://www.r2clickthrough.com/blog/advantage-in-2026-what-changed-for-media-buyers/)

### Inferences
- "Manual vs Advantage+" no longer means two campaign types. It is a toggle state. Every manual override, whether interest fences, placement exclusions or ad-set budgets, removes the campaign from Advantage+ status, and Meta's model then has less freedom.
- With ad-set placement exclusions gone (Aug 2026) and Threads on by default (Oct 2026), brand-safety and placement-quality management has moved to two places: account-level settings and value rules (bid reductions of at most 90%).
- Losing the 7-day and 28-day view windows (Jan 2026) mainly affects reporting and API dashboards. Advertisers who relied on long view windows will see lower reported conversions without any change in real outcomes.

### Gaps
- I could not open the primary v25.0 changelog to confirm the May 19, 2026 all-versions cutoff. It comes from trade quoting.
- I found no Meta-official public announcement of the Aug 2026 ad-set placement exclusion removal; all sources are agency blogs.
- The claim that manual placements were removed for Sales/Leads/App in Oct 2026 is single-source and unverified.

---

## 3. Full end-to-end AI ad automation ("goal plus budget") and its status in late 2026

### Takeaway
The WSJ reported in June 2025 that Meta aimed for fully automated ad creation and targeting by end of 2026. Zuckerberg has described the goal as a business giving "a business objective and... a credit card or bank account" and AI doing everything else.

As of Meta's latest primary statements (Oct 6 and Oct 21, 2026), the goal is not shipped as a no-touch product. What Meta has shipped or is testing:
- The Meta AI business assistant with memory.
- Conversational campaign planning, creation, targeting and budget changes, described as "coming soon" or as "rolling out", always with previews and approvals.
- An Ads MCP server whose agent-staged campaigns land as drafts that need human approval.
- Gen-AI creative used by about 10M advertisers.

Meta now frames this as a human-in-control agent, not an autonomous system.

### Cited Findings
- [BACKGROUND 2025, reported, not a Meta announcement] WSJ (June 2025) reported Meta aimed to let brands fully automate ad creation and targeting by end of 2026: a product image plus a budget goal, with AI producing the visuals, video and copy and choosing the audience on FB/IG — [Marketing Dive](https://www.marketingdive.com/news/meta-plans-to-enable-fully-ai-automated-ads-by-2026/749613/); [Benzinga](https://www.benzinga.com/markets/tech/25/06/45722563/mark-zuckerbergs-meta-to-offer-fully-automated-ai-based-ad-creation-by-2026-report)
- [CONFIRMED-META] Zuckerberg on the Q3 2025 call (Oct 29, 2025): "advertisers are increasingly just going to be able to give us a business objective and give us a credit card or bank account, and have the AI system basically figure out everything else that's necessary, including generating video or different types of creative that might resonate with different people that are personalized in different ways, finding who the right customers are." — [Meta Q3 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q4 2025 (Jan 2026): "In Q4, we started testing our Meta AI business assistant with advertisers... so each business has an AI assistant they can chat with that remembers their businesses' goals." The video generation tools' combined run-rate "hit $10 billion in Q4." — [Q4 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q1 2026 (Apr 29, 2026) — [Q1 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf)
  - The business assistant was "fully rolled out to all eligible advertisers on supported Meta buying surfaces". Account issues are resolved at a 20% higher rate.
  - "Meta ads AI connectors in open beta, providing advertisers the ability to connect their Meta ad account directly to an AI agent."
  - More than 8M advertisers use at least one gen-AI creative tool. Video generation users saw more than 3% higher conversion rates in tests.
- [CONFIRMED-META] Q2 2026 (Jul 29, 2026) — [Q2 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf)
  - Over 9M small businesses use an AI creative tool, and image-generation adoption more than doubled.
  - A "new end-to-end creative solution" turns performance signals into creative decisions.
  - Muse Image is being brought into ad creative.
  - Zuckerberg: Meta Business Agents are global on WhatsApp/Messenger, with more than 1M businesses weekly. "Over time, we'd like to build this into a business-in-a-box service". Meta expects to evolve AI products "to be like our ad systems where businesses only pay us when we achieve results."
- [CONFIRMED-META] Advertising Week NY, Oct 6, 2026 — [Meta for Business](https://business.meta.com/news/advertising-week-new-york-2026/)
  - Assistant memory and context: launched.
  - Conversational campaign planning, creation, targeting and budget changes: "coming soon" with previews, approvals and controls.
  - Scheduled tasks and alerts: testing. Importing brand guidelines from other AI tools: testing.
  - Ads MCP server: agent-staged work lands as a draft in Ads Manager, and every action needs advertiser permissions and explicit approval. Partners include Kochava, Snowflake, Triple Whale, Perplexity and Databricks.
  - Advantage+ creative video from static assets: generally available.
  - AI audience discovery in Detailed Targeting "by the end of the year".
- [CONFIRMED-META] Q3 2026 (Oct 21, 2026) — [Q3 2026 transcript](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf)
  - "advertisers who adopted its recommendations drove almost 5% more conversions at the same cost per conversion and increased their advertising investment by 9%... We are rolling out additional capabilities, including creative insights, stronger business context and more agentic actions... plan, create and optimize campaigns, as well as schedule tasks and alerts, through a conversational experience with approvals and previews that keep them in control."
  - "nearly 10 million advertisers used at least one of these [gen AI creative] tools. Advertiser adoption of our video generation features grew 25% quarter-over-quarter."
  - Partnership ads run-rate is over $15B, up 97% YoY. Creator Marketing Hub is global, with more than 10M creators.
  - Susan Li said gen-AI tools will keep expanding "primarily through the Advantage+ suite". She described Muse for small businesses as a future opportunity.
- [TRADE/INTERPRETATION] Some coverage says agentic actions are live; other coverage says they are in testing with no rollout date. The "live vs testing" status is contested, and Meta's own post says "coming soon" — [AI Agent Chronicle](https://aiagentchronicle.com/articles/2026-10-19-meta-s-ads-manager-ai-goes-agentic-it-can-now-build-your-campaigns-not-just-advi/); [Relevant Audience](https://www.relevantaudience.com/meta/meta-advertising-week-new-york-2026-ad-tools/)
- [TRADE] Muse for Small Business launched Sep 29, 2026, connecting to ad accounts, Shopify, Klaviyo and Canva — [Common Thread Collective tracker](https://commonthreadco.com/blogs/coachs-corner/meta-ads-changes-2026)
- [TRADE quoting a Meta Help Center notice] Related risk: Meta's revised Commercial, Self-Serve, Product Catalog and Ad Creative Generative AI terms (originally Oct 30, then Nov 20, 2026) would have made advertisers solely responsible for errors in AI-generated ad content. Meta paused them on Nov 5, 2026 with no new date, citing the need to finish consulting European regulators (UK CMA pressure is also reported). The current terms remain in force — [Search Engine Journal](https://www.searchenginejournal.com/meta-pauses-updated-business-ad-terms/596493/); [PPC Land](https://ppc.land/meta-halts-its-nov-20-terms-that-would-let-it-crawl-business-websites/)
- [TRADE] A Meta spokesperson said advertisers "can turn off individual Advantage+ features in Ads Manager at any time" — [Hisan Ali blog](https://hisanali.com/blog/meta-ai-ad-terms-2026/), via search summary

### Inferences
- In Nov 2026 the "goal plus budget" vision exists as a set of parts rather than one product:
  - Advantage+ automates audience, placement and budget.
  - Gen-AI produces creative variants.
  - The business assistant and Muse handle conversational setup.
  - MCP and connectors let outside agents operate accounts.
- Every Meta statement in Q3 and Q4 2026 stresses approvals, previews and drafts. Meta appears to have stepped back from "no-touch" framing, possibly because of the AI-liability and regulatory friction around the terms.
- Expect Q4 2026 and the Jan 2027 earnings call to show whether conversational campaign creation reached general availability. By Meta's own Oct 6 wording it was not yet GA.

### Gaps
- Meta has made no official statement confirming or abandoning the "by end of 2026" target. That timeline came from WSJ reporting, not from Meta.
- I found no Meta figure for the share of campaigns created fully by AI or by agents.

---

## 4. Inventory: Threads, WhatsApp (Status/Updates tab, Channels, messaging), Reels and Facebook

### Takeaway
New inventory came in stages:
- **Threads:** ads were global in Feed by Oct 2025, expanded to the UK, EU and Brazil from Jan 2026, and the global expansion was completed in Q2 2026. Threads became a default placement around Oct 19-26, 2026, and the Instagram-account requirement was dropped in Sep 2026.
- **WhatsApp Status ads:** "hundreds of millions" of people viewed them daily by Q1 2026. More destinations and goals were added in Q2 2026, and the global rollout is "on track". Status ads and Promoted Channels began a global rollout in late Feb 2026, outside the EU per trade reports.
- **Facebook:** Meta increasingly redistributes ads across users and sessions instead of raising ad load.

Ad-impression growth slowed from +19% (Q1 2026) to +10% (Q3 2026) while price per ad rose.

### Cited Findings
- [CONFIRMED-META] Q3 2025 (Oct 29, 2025): "Ads are now running globally in Feed on Threads... Within WhatsApp Status, we are continuing to gradually introduce ads and expect to complete the roll out next year." Click-to-WhatsApp ads revenue grew 60% YoY — [Q3 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q4 2025 (Jan 2026) — [Q4 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf)
  - "Within Threads, we are beginning to expand ads to all remaining countries this month, including the UK, European Union, and Brazil. On WhatsApp, we expect to complete the roll out of ads in Status throughout the year, with the level of ads remaining low in the near-term."
  - "in the second half of 2025, our initiatives on Facebook to redistribute ads across users and sessions delivered a nearly 4x larger revenue impact than Facebook ad load increases."
- [CONFIRMED-META] Q1 2026 (Apr 29, 2026): ads on Threads were brought to more markets. "On WhatsApp... ads in Status, with hundreds of millions of people now viewing them daily." Business AIs on WhatsApp expanded to SMBs in LatAm and Indonesia and handle more than 10M conversations a week — [Q1 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf)
- [CONFIRMED-META] Q2 2026 (Jul 29, 2026) — [Q2 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf)
  - "completing our global ads expansion on Threads. On WhatsApp, we have introduced support for more types of ad destinations and advertiser performance goals in Status and continue on track toward our global rollout."
  - The Meta Business Agent Platform for enterprises on WhatsApp was introduced in July 2026.
- [CONFIRMED-META] Q3 2026 (Oct 21, 2026) — [Q3 2026 transcript](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf)
  - Zuckerberg: "Threads has now overtaken X in monthly actives". Threads time spent per user is up more than 20% YoY.
  - Instagram time per user is at an all-time high and growing double digits. Facebook Reels time is at all-time highs and growing double digits.
  - FoA "other revenue" was $1.1B, up 59%, "driven primarily by WhatsApp paid messaging and subscriptions."
- [TRADE] WhatsApp Status ads and Promoted Channels in the Updates tab: announced as rolling out globally on Feb 27, 2026. Ads appear only in the Updates tab, and chats, groups and calls stay ad-free. Targeting uses location, language, followed channels and ad interactions, not personal messages. The EU rollout comes later — [WABetaInfo](https://wabetainfo.com/whatsapp-is-rolling-out-promoted-channels-and-status-ads-globally/); [ChatMaxima](https://chatmaxima.com/blog/whatsapp-status-ads-promoted-channels-2026/)
- [BACKGROUND 2025] WhatsApp first announced Updates-tab ads (Status ads, Promoted Channels, Channel subscriptions) in June 2025. This is from my background knowledge and was not re-verified in this session; the Q3 2025 call confirms a gradual Status ads rollout through 2025.
- [TRADE plus Meta help-page wording] Threads became a default placement in all campaigns globally, announced around Oct 19, 2026 and completed the week of Oct 26. Meta's Threads ads page reportedly says "When you run a campaign in Meta Ads Manager, you are opted in to ads on Threads by default." Advertisers can no longer switch Threads off per ad set. The levers left are account-level settings and value rules with bid reductions of at most 90% — [Common Thread Collective](https://commonthreadco.com/blogs/coachs-corner/meta-is-making-threads-ads-the-default-placement-for-all-advertisers-this-week-what-ecommerce-brands-must-do-before-october-26); [BuildMVPFast](https://www.buildmvpfast.com/blog/threads-ads-default-placement-meta-opt-out-2026)
- [TRADE] Sep 22, 2026: Meta removed the requirement to have an Instagram account to run Threads ads — [Common Thread Collective tracker](https://commonthreadco.com/blogs/coachs-corner/meta-ads-changes-2026)
- [TRADE] New Reels and Instagram formats in 2026, per the same tracker — [Common Thread Collective](https://commonthreadco.com/blogs/coachs-corner/meta-ads-changes-2026)
  - Instagram live video ads from Sep 29, 2026.
  - Ads Super Burst moved to GA (Oct 14), and First Impression Ads entered limited US testing.
  - Reels Trending Ads expanded to 15 always-on categories (Oct 15).
  - Messenger Stories placement removed (Aug 27).
- [CONFIRMED-META] Ad impressions and price per ad, year over year:

| Quarter | Ad impressions | Avg price per ad | Meta's stated drivers |
|---|---|---|---|
| Q3 2025 | +14% | +10% | Impressions: video surfaces. Price: demand from better ad performance |
| Q4 2025 | +18% | +6% | |
| Q1 2026 | +19% | +12% | Performance gains, macro, currency |
| Q2 2026 | +14% | +12% | |
| Q3 2026 | +10% | +14% | "ad performance gains and improvements in macro conditions," partly offset by impression growth "from lower-monetizing surfaces and regions" |

Sources: [Q3 2025](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf), [Q4 2025](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf), [Q1 2026](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf), [Q2 2026](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf) and [Q3 2026](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf) transcripts.
- [TRADE] Q3 2026 regional split: APAC impressions +14% with price per ad +1%; US & Canada price per ad +23% on +8% impressions — [Relevant Audience](https://www.relevantaudience.com/meta/meta-q3-2026-ad-price-impressions-asia-pacific/)

### Inferences
- Threads and WhatsApp Status are lower-priced, lower-monetizing inventory, and Meta explicitly blames them for holding down average price. Defaulting Threads into all campaigns means more of an advertiser's budget can flow there automatically. For direct-response advertisers, check Threads and WhatsApp Status performance in placement breakdowns and use value rules if needed.
- APAC CPM-type prices are rising much more slowly (+1% YoY in Q3 2026) than in the US (+23%). That is relevant to Southeast Asian advertisers such as those in Indonesia, though it is a regional average.
- Click-to-WhatsApp plus Business AIs / Business Agents is Meta's main conversational-commerce path, and Indonesia was an early expansion market for Business AIs (Q1 2026).

### Gaps
- No primary Meta newsroom post confirmed the exact dates of the Threads default-placement switch or of the WhatsApp Updates-tab global rollout. Those are trade-sourced.
- I found no Meta figures for WhatsApp Status ad load or pricing, or for Threads ad revenue.

---

## 5. Policy and platform changes: targeting exclusions, removed targeting options, Advantage+ audience defaults, EU, ad review, terms

### Takeaway
- Detailed-targeting (interest and behaviour) exclusions were phased out in 2025. Custom-audience exclusions survive, and Meta added exclusion-only audiences and customer-lifecycle exclusions in 2026.
- Advantage+ audience is the default, and detailed targeting acts as a "suggestion".
- In the EU, a revised "Less Personalized Ads" offering rolled out in Q1 2026.
- New ad terms putting AI-content liability on advertisers were paused on Nov 5, 2026.
- I found no reliable primary source on a 2026 policy change aimed specifically at digital-product or course advertisers. Trade sources describe stricter enforcement of misleading claims and personal attributes.

### Cited Findings
- [TRADE, conflicting dates] Detailed targeting exclusions:
  - PPC Land's 2025 timeline lists "Jan 21 (detailed targeting exclusions removed)" — [PPC Land](https://ppc.land/meta-deprecates-legacy-campaign-apis-for-advantage-structure/)
  - Other agency blogs say they were removed from active campaigns on Mar 31, 2025 and from new ad sets around Jun 10, 2025 (citing the Meta Help Center). One says they were fully phased out on Jan 31, 2026 — [Conversios](https://www.conversios.io/blog/meta-advantage-audience-vs-detailed-targeting-2026-guide/); [Adsuploader](https://adsuploader.com/blog/facebook-custom-audience-exclusions)
  - All sources agree that custom-audience exclusions were not removed.
- [TRADE] Interest consolidation: campaigns using deprecated or consolidated interest options reportedly stopped delivering on Jan 15, 2026. Under Advantage+ Audience, entered detailed targeting is treated "as a suggestion, not a fence" — search summary of [Pixelmovers](https://pixelmovers.co/blog/meta-detailed-targeting-removed-what-works-2026) and [Advlaunch](https://advlaunch.us/blog/meta-detailed-targeting-removed-2026). Low-quality sources with conflicting dates.
- [CONFIRMED-META dev docs, via trade] In the API, Advantage+ audience status requires either geo-only targeting or individual options with relaxation enabled. Narrow manual targeting removes the campaign from Advantage+ state — [PPC Land](https://ppc.land/meta-deprecates-legacy-campaign-apis-for-advantage-structure/)
- [CONFIRMED-META] AI-enabled audience discovery: describe the ideal customer in plain language, coming to Detailed Targeting "by the end of the year" (2026) — [Meta for Business, Oct 6, 2026](https://business.meta.com/news/advertising-week-new-york-2026/)
- [CONFIRMED-META] EU — [Q3 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf); [Q4 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf)
  - Q3 2025: Meta warned the European Commission could force changes to the Less Personalized Ads offering.
  - Q4 2025: "we recently aligned with the European Commission on further changes to our Less Personalized Ads offering, which we will begin rolling out this quarter", with "some headwinds" expected in Q1 2026.
- [TRADE] June 2026 (Cannes): DMA-related removal of certain EU targeting capabilities. July 2026: location-based fees on ads reaching European users — [Common Thread Collective tracker](https://commonthreadco.com/blogs/coachs-corner/meta-ads-changes-2026). Not verified against Meta.
- [CONFIRMED-META, legal context] The Q3 2026 results included a $9.9B charge for the August 2026 multistate attorneys general agreement — [Q3 2026 transcript](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf). The ad-product implications of the settlement were not detailed in the call.
- [TRADE quoting a Meta notice] Terms — [Search Engine Journal](https://www.searchenginejournal.com/meta-pauses-updated-business-ad-terms/596493/); [PPC Land](https://ppc.land/meta-halts-its-nov-20-terms-that-would-let-it-crawl-business-websites/)
  - The Commercial / Self-Serve / Product Catalog / Ad Creative Gen-AI terms updates were paused Nov 5, 2026, before the Nov 20 effective date.
  - Existing terms still allow Meta to crawl advertiser websites for "research and training" when an order is placed.
- [TRADE] Oct 14, 2026: Meta began testing AI-generated landing pages on fewer than 5% of impressions. Standard pixels and GA4 may not fire on these pages — [Common Thread Collective tracker](https://commonthreadco.com/blogs/coachs-corner/meta-ads-changes-2026)
- [TRADE/INTERPRETATION] Digital products and courses: the guidance is to promote the skill taught, not income or results. "Get rich quick" and deceptive claims are prohibited. Rejections for "personal attributes" (copy addressing the viewer's health, age or finances) are common and fixable by rewording. Reports describe a 2026 tightening of misleading-claims and personal-attribute detection, and say account behaviour (fast budget scaling, new devices) can trigger restrictions — [Stackmatix](https://www.stackmatix.com/blog/meta-ads-policy); [AuditSocials](https://www.auditsocials.com/blog/meta-ad-policy-updates-2026-guide). Low-to-medium reliability; these are not Meta policy pages.

### Inferences
- For a digital-product advertiser in 2026:
  - Targeting is mainly broad / Advantage+ audience.
  - Exclusions are possible only through custom audiences, exclusion-only audiences or customer-lifecycle settings.
  - Copy is the main compliance risk: avoid income claims and avoid "you" statements about personal attributes.
- If AI-generated landing pages and text rewriting are on by default, advertisers in regulated or claims-sensitive categories should review Advantage+ creative toggles. They still carry content risk even though the new liability terms are paused.

### Gaps
- I could not pin down the exact official date for removal of detailed targeting exclusions; sources conflict (Jan 21, Mar 31 or Jun 10, 2025, or Jan 31, 2026). Check the Meta Business Help Center.
- I found no primary Meta source on 2026 changes to the health & wellness lower-funnel event restrictions (background: these started in early 2025), and nothing specific to digital-product or course ad review in 2026.
- The EU DMA targeting removals and location fees (June and July 2026) are unverified.

---

## 6. Q1-Q3 2026 earnings commentary: impressions, price per ad, AI-driven conversion gains

### Takeaway
Ad revenue grew about 26% YoY in Q3 2026 to $63.1B. Growth shifted from impressions (+19% in Q1 2026, +10% in Q3) to price (+12%, then +14%). Meta attributes the price rise mainly to AI-driven ad-performance gains, and each quarter it listed specific model launches with conversion lifts. Q4 2026 revenue guidance is $73-76B.

### Cited Findings
- [CONFIRMED-META] Q3 2026 results (Oct 21, 2026) — [Meta Q3 2026 8-K exhibit 99.1](https://www.sec.gov/Archives/edgar/data/0001326801/000162828026066700/meta-09302026xexhibit991.htm)
  - Total revenue $64.60B (+26%). Advertising revenue $63.06B (+26%).
  - Ad impressions +10%, average price per ad +14%.
  - Family daily active people 3.64B (+3%).
  - 2026 capex $135-145B. Q4 2026 revenue outlook $73-76B.
  - Headcount 66,775, down 15% YoY.
- [CONFIRMED-META] Q3 2026 call AI ad gains (summarized in section 1) — [Q3 2026 transcript](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf)
  - Generative retrieval on FB Feed: about +2% conversions in targeted segments.
  - GEM expansion: +1.7% offsite conversions and +9.6% app ad conversions.
  - Andromeda: +1.4% FB conversions.
  - Business-assistant adopters: about +5% conversions at the same CPA and +9% spend.
  - About 10M advertisers on gen-AI creative tools; video generation adoption +25% QoQ.
  - Partnership ads run-rate over $15B (+97%).
- [CONFIRMED-META] Q3 2026 outlook — [Q3 2026 transcript](https://s21.q4cdn.com/399680738/files/content_files/META-Q3-2026-Earnings-Call-Transcript.pdf)
  - Susan Li described a "robust and healthy" pipeline of "business-as-usual machine learning" improvements, plus new "LLM-oriented AI infrastructure" research bets for ranking.
  - She expects gen-AI ad tools to grow "primarily through the Advantage+ suite" (image to video, sound) "in service of making the ads increasingly personalized."
- [CONFIRMED-META] Q2 2026 (Jul 29, 2026) — [Q2 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf)
  - Impressions +14%, price per ad +12%.
  - Meta Generative Recommender introduced.
  - +8.3% ad clicks and +15.7% conversions on Facebook from GEM plus sequence learning plus user understanding.
  - Advantage+ end-to-end run-rate over $75B.
  - Zuckerberg: "On a dollar basis, our ads business is reporting faster year-over-year revenue growth than any other company's reported ad business."
- [CONFIRMED-META] Q1 2026 (Apr 29, 2026) — [Q1 2026 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2026/q1/META-Q1-2026-Earnings-Call-Transcript.pdf)
  - Impressions +19%, price per ad +12%.
  - Lattice plus GEM: +6% LPV conversion rate.
  - Adaptive Ranking: +1.6% conversion rate.
  - Value Optimization run-rate over $20B. Partnership ads $10B.
  - The Manus deal was "still working through the details."
- [CONFIRMED-META] Q4 2025 (Jan 2026) — [Q4 2025 transcript](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf)
  - Impressions +18%, price per ad +6%.
  - "year-over-year conversion growth accelerating through the fourth quarter."
  - Video generation tools run-rate $10B.
- [TRADE/INTERPRETATION] Analysts called Q3 2026 the "crossover" quarter, when price growth overtook impression growth — [InvestMoat](https://www.investmoat.com/research/meta-q3-and-the-price-per-ad-crossover); [FourWeekMBA](https://fourweekmba.com/ai-metas-price-per-ad-rose-14-as-impression-growth-slowed/). The 10-Q reportedly attributes the price increase to demand helped by improved targeting and measurement (search summary).

### Inferences
- For advertisers, rising price per ad (+12-14% YoY through 2026, +23% in US/Canada in Q3) means CPMs are rising in most markets. Meta argues that conversion-rate gains from GEM and Andromeda offset this, so the comparison that matters is CPA and ROAS trend, not CPM.
- Q4 2026 guidance of $73-76B, against $64.6B in Q3, implies a very strong holiday auction. Expect elevated Q4 CPMs, especially in the US.

### Gaps
- I did not obtain Q4 2026 actuals; they will be reported in late Jan 2027.
- I did not verify the regional price-per-ad breakdown (APAC +1%, US +23%) against the Q3 2026 10-Q directly; it is trade-sourced.
