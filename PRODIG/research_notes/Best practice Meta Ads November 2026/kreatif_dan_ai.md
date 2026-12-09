# Meta Ads Creative Strategy and Generative AI Tools: State as of November 2026

Research date: 2026-11-30. Each claim carries the date of its source where known. Older material (before 2026) is marked [OLDER]. Most of the evidence comes from third-party agencies, vendors and trade press. Primary Meta documentation was hard to retrieve through search, and this is flagged throughout.

Source note: Motion's research library (motionapp.com) now redirects (301) to runneth.com/library/... (checked 2026-11-30). This suggests a rebrand or domain move. Cite either URL.

---

## 1. What "creative diversification" means under Andromeda, and how Entity ID / similarity grouping affect delivery

### Takeaway
Under Andromeda, the diversification that counts is between genuinely distinct concepts: different personas, pain points, angles, hooks, formats and visual identities, not small tweaks to one ad. Meta's position is confirmed: ads that "look or feel alike" are treated as variations of one creative and share learning and delivery. The specific mechanics practitioners describe ("Entity ID", similarity scores, a 60% suppression threshold) are NOT confirmed by Meta. Meta keeps its guidance deliberately outcome-based.

### Cited Findings
**Andromeda basics**
- Andromeda launched in late 2024. It is Meta's ad *retrieval* engine. Meta's Engineering Blog (2 Dec 2024) cites a "10,000x increase in the complexity of models used for ads retrieval" [OLDER, primary engineering source, as cited by Atria]. — [Atria, 27 Apr 2026](https://www.tryatria.com/blog/andromeda-meta-ads)
- Jon Loomer (July 2026): Andromeda narrows tens of millions of ads down to a few thousand candidates. "It's not an algorithm, and it doesn't rank winners (GEM does)." — [Jon Loomer, Master Brief, 2 Jul 2026](https://www.jonloomer.com/meta-ads-master-brief/)

**Meta's own statements**
- Meta (April 2025) called creative diversification the best lever for finding the most relevant audiences, and described it as "a wide range of ad creatives with different themes, messages, and visuals" [OLDER]. — [Adscale summary](https://adscale.com/blog/meta-andromeda-update/); [Darkroom](https://www.darkroomagency.com/observatory/meta-andromeda)
- A Meta post from December 2025 says that when multiple ads look or feel alike, Meta treats them as variations of the same creative. Meta's creative-differentiation page warns that "This overlap limits your reach and ultimately leads to Creative limited or Creative fatigue status" [OLDER, as quoted in secondary coverage; I could not retrieve the Meta page directly]. — [Search summary of Jon Loomer / Meta coverage](https://www.jonloomer.com/meta-andromeda-creative-diversification/); [CreatStrat](https://creatstrat.com/blog/creative-diversification-meta-ads.html)
- Meta spokesperson Alisha Swinteck (28 Sep 2026, via Marketing Brew): diversifying creative is a "longstanding best practice," and Meta's advice is "deliberately outcome-based (not model-specific), like 'diversify your creative, test, and let the system optimize.'" Meta does not explain how its ranking models represent individual creative assets. — [Marketing Brew, 28 Sep 2026](https://www.marketingbrew.com/stories/meta-ad-creative-diversification-best-practices-advertiser-approach); [Relevant Audience summary](https://www.relevantaudience.com/meta/meta-ad-creative-diversification-same-hook-same-ad/)
- Since June 2026 Meta has been testing creative-insights metrics in the Insights API with a "small number of agencies/GCR resellers." They are "not widely available," and Meta gave no names or release date (28 Sep 2026). — [Relevant Audience / Marketing Brew](https://www.relevantaudience.com/meta/meta-ad-creative-diversification-same-hook-same-ad/)
- Q2 2026 earnings call (July 2026): CFO Susan Li linked model changes, including GEM, to an 8.3% increase in ad clicks. This figure is not specific to creative. — [Relevant Audience](https://www.relevantaudience.com/meta/meta-ad-creative-diversification-same-hook-same-ad/)

**Entity ID / similarity grouping (practitioner claims)**
- Practitioner claim: Andromeda clusters similar ads and gives them a single Entity ID, so "50 variations sharing the same hook and offer count as one Entity ID" and compete for one retrieval slot. — [Atria, 27 Apr 2026](https://www.tryatria.com/blog/andromeda-meta-ads)
- Counter-claim: Meta "has never confirmed" the Entity ID claims. It "does not publish an advertiser-facing Entity ID optimization system, a universal weekly creative quota, or a fixed fatigue penalty." No Entity ID appears in Ads Manager or the API. — [Adsuploader](https://adsuploader.com/blog/meta-andromeda); [AdriseLab](https://adriselab.com/blog/meta-andromeda-algorithm-2026)
- The "60% Creative Similarity Score = suppressed" threshold circulates widely (e.g. digitaltimesavers.com), but no Meta source supports it. Treat the 40% and 60% figures as unverified. — [Digital Time Savers](https://digitaltimesavers.com/why-creative-is-the-new-targeting-how-meta-ads-actually-work-in-2026/); refuted by [Adsuploader](https://adsuploader.com/blog/meta-andromeda) and [Mintec](https://mintec.co/blog/meta-ai-variations-creative-similarity-2026/)
- Agency example of what counts as "the same" ad: two videos of the same person that differ only in on-screen text count as one creative (agency paid media director, Sep 2026). — [Relevant Audience](https://www.relevantaudience.com/meta/meta-ad-creative-diversification-same-hook-same-ad/)

**Creative Diversity rating in Ads Manager (new, 2026)**
- Common Thread Collective (agency) reports that a **Creative diversity** column went live on **26 Aug 2026** at ad set level (Customize Columns > "Creative diversity"). It rates each ad set **Low / Medium / High**. Meta labels it "estimated and in development." It reportedly evaluates five dimensions: content style, messaging theme, hook type, format, and spokesperson/visual identity. — [Common Thread Collective, 9 Sep 2026](https://commonthreadco.com/blogs/coachs-corner/metas-new-creative-diversity-score-is-live-in-ads-manager-what-ecommerce-brands-must-act-on-now)
- CTC's interpretation (agency, not Meta): Meta's Generative Recommender groups visually and thematically similar ads into one "creative entity," so 10 similar product shots count as 1 creative. A Low score limits which audience segments the AI can reach, especially in Advantage+ Shopping. — [CTC, 9 Sep 2026](https://commonthreadco.com/blogs/coachs-corner/metas-new-creative-diversity-score-is-live-in-ads-manager-what-ecommerce-brands-must-act-on-now)
- Conflict: some guides call the metric "Creative Similarity" under creative performance metrics. Others say Meta publishes no similarity score. The Delivery column flags "Creative limited" / "Creative fatigue" when ads are too alike. — [Atria](https://www.tryatria.com/blog/andromeda-meta-ads); [Adsuploader](https://adsuploader.com/blog/meta-andromeda)

**Diversification dimensions recommended by practitioners**
- Vary pain points, personas, emotional triggers and formats; minor tweaks don't count. — [Atria, Apr 2026](https://www.tryatria.com/blog/andromeda-meta-ads)
- Loomer (Jul 2026): "More ads won't get you there. Genuinely diverse ads will." Build diversity in phases. Put persona-focused ads in the same ad set rather than splitting them into separate ad sets. — [Jon Loomer, 2 Jul 2026](https://www.jonloomer.com/meta-ads-master-brief/)
- Relevant Audience's own five-dimension matrix: format, hook, message, tone, look. — [Relevant Audience, Sep 2026](https://www.relevantaudience.com/meta/meta-ad-creative-diversification-same-hook-same-ad/)
- CTC: build at least 4 distinct "creative families," each differing on at least 3 of the 5 dimensions. Add at least 3 genuinely different formats (e.g. UGC video, product demo, testimonial/before-after) to each Low-rated ad set. Changing only colors, crops or headlines doesn't count. — [CTC, Sep 2026](https://commonthreadco.com/blogs/coachs-corner/metas-new-creative-diversity-score-is-live-in-ads-manager-what-ecommerce-brands-must-act-on-now)
- Unverified date claim: one blog says Meta upgraded Andromeda in October 2026. I could not confirm this against Meta sources. — [search summary, Andromeda guides](https://succession.media/guides/meta-andromeda/)

### Inferences
- The safe operating model: treat each *concept* (persona × angle × format × visual identity) as the unit of diversity. Treat text or color variants of a concept as one creative for delivery purposes. Whether or not "Entity ID" is the literal internal name, Meta's own "look or feel alike = same creative" language implies the same behaviour.
- The Creative diversity column (Low/Medium/High) is the closest thing to a first-party diagnostic. Check it per ad set, but treat it as beta.

### Gaps
- I could not retrieve Meta's primary December 2025 creative-diversification post or its Help Center page directly, so the quotes come via secondary sources.
- There is no Meta-published similarity threshold, and no confirmation that "Entity ID" is an official term.
- No primary confirmation of the 26 Aug 2026 Creative diversity rating launch beyond the CTC article and other blogs.

---

## 2. Creative volume per ad set/campaign, refresh cadence, and fatigue signals

### Takeaway
Meta publishes no official count of creatives per ad set or campaign. Practitioner consensus in 2026 is a small set of genuinely distinct concepts: about 3–10 per ad set, or 5–15 distinct assets per campaign, rather than dozens of near-duplicates. Volume should scale with spend. Motion data shows average weekly new creatives ranging from about 2.8 (under $10K/month) to about 18.8 (enterprise). Refresh cycles of 2–4 weeks are typical for prospecting. Fatigue is diagnosed from CTR decline, rising CPA/CPM, a falling first-time impression ratio and Meta's "Creative fatigue" delivery status. Frequency alone is not proof of fatigue.

### Cited Findings
**How many creatives**
- Meta gives no recommended number of ads per ad set or campaign (Sep 2026). — [Relevant Audience / Marketing Brew](https://www.relevantaudience.com/meta/meta-ad-creative-diversification-same-hook-same-ad/)
- Atria (Apr 2026): "5 to 10 genuinely distinct concept angles per campaign," with a minimum of 5. — [Atria](https://www.tryatria.com/blog/andromeda-meta-ads)
- lp.agency suggests 10–15 distinct assets per Advantage+ campaign (expert opinion). — [lp.agency](https://lp.agency/blog/the-2026-paid-social-playbook)
- Loomer (Jul 2026): he tried launching "20, 30, or 50 ads at once" and found it wasteful, because Meta concentrates budget on a small handful anyway. For creative tests he uses "two to five ads (possibly up to 10)." — [Jon Loomer, Master Brief](https://www.jonloomer.com/meta-ads-master-brief/)
- New creative workflow (in test, Apr 2026): up to **10 images/videos in a single ad**. It "appears set to replace both Flexible Format and Dynamic Creative." — [Jon Loomer, New Creative Workflow](https://www.jonloomer.com/new-creative-workflow-meta-ads/); [Master Brief](https://www.jonloomer.com/meta-ads-master-brief/)

**Motion Creative Benchmarks 2026 (dataset Sep 1 2025 – Jan 1 2026)**
- Dataset: $1.29B Meta spend, 578,750 creatives, 6,015 accounts. It measures spend, not ROAS. — [Motion/Runneth Creative Benchmarks 2026](https://runneth.com/library/research/creative-benchmarks-2026/)
- About 5% of creatives are "winners" (≥10× account median spend and ≥$500). Winners take about 55% of spend: 23% of spend at Micro accounts, 64% at Enterprise. — [Motion/Runneth](https://runneth.com/library/research/creative-benchmarks-2026/); [spend concentration page](https://motionapp.com/library/research/creative-benchmarks-2026/spend-concentration)
- Winner share by account size: about 3.8% (smallest) to about 8.2% (enterprise), per secondary coverage. — [Jeena](https://jeena.tech/blog/ad-creative-testing-benchmarks-2026)
- Weekly new creatives: about 2.8/week under $10K/month, about 6.6/week at $50–200K/month, about 18.8/week at $1M+. Top-quartile accounts ship about 2.4× their tier average (secondary summary; Motion's main page confirms only the 18.8 enterprise figure). — [Sepia Lab summary](https://sepia-lab.com/en/blog/ad-creative-volume-benchmarks); [Motion/Runneth](https://runneth.com/library/research/creative-benchmarks-2026/)

**Refresh cadence**
- Atria: "a refresh cycle every two to three weeks for active prospecting campaigns" (Apr 2026). — [Atria](https://www.tryatria.com/blog/andromeda-meta-ads)
- Fatigue timelines of 2–4 weeks. Meta attaches no official frequency threshold. — [PPC Land](https://ppc.land/creative-fatigue/)
- Proactive swaps every 7–10 days (aggressive, vendor opinion). — [Mintlify / meta-ads-kit](https://www.mintlify.com/TheMattBerman/meta-ads-kit/reports/fatigue-detection)
- Winning creator (partnership) ads lasted an average of 36 days, after which CPA rose 1.8× (Agentio, vendor study, Aug 2026). — [Tubefilter, 13 Aug 2026](https://tubefilter.com/2026/08/13/agentio-study-meta-partnership-ads-creator-marketing)
- Counterpoint: Loomer (Jul 2026) says "Creative fatigue is rarely the true problem today unless you've restricted your audience or limited variations," and "Frequency is context-dependent rather than a magic threshold." — [Jon Loomer](https://www.jonloomer.com/meta-ads-master-brief/)
- Counterpoint [OLDER]: a 2023 System1 analysis found "little evidence of ads wearing out." — [PPC Land](https://ppc.land/creative-fatigue/)

**Fatigue signals**
- Meta's Delivery column statuses "Creative fatigue" / "Creative limited". — [Adsuploader](https://adsuploader.com/blog/meta-andromeda); [Meta wording quoted via CreatStrat](https://creatstrat.com/blog/creative-diversification-meta-ads.html)
- First-Time Impression Ratio (the share of impressions served to people who haven't seen the ad): refresh when it drops. — [Atria](https://www.tryatria.com/blog/andromeda-meta-ads)
- CTR is the earliest warning. Triggers cited: a 15–20% CTR drop over a few days, or a 10–15% week-over-week drop, judged over a minimum 7–10 day window. — [Mintlify](https://www.mintlify.com/TheMattBerman/meta-ads-kit/reports/fatigue-detection); [Triple Whale](https://www.triplewhale.com/blog/creative-fatigue.md)
- Frequency heuristics: about 2.5 for cold audiences and 5.0 for retargeting (inbeat); 2.5–3.0 for TOF (Atria, Jun 2026). Small audiences can produce the same pattern without true fatigue. — [inbeat](https://inbeat.agency/blog/facebook-creative-fatigue); [PPC Land](https://ppc.land/creative-fatigue/); [NewEngen](https://newengen.com/insights/creative-fatigue/)

### Inferences
- A practical 2026 rule: 3–6 distinct concepts per ad set at launch, and add 1–3 new *concepts* (not variants) every 1–3 weeks, scaling with spend per the Motion tiers. Small advertisers (under $10K/month) cannot sustain enterprise volume, and about 3 new creatives a week is in line with peers.
- Because about 95% of creatives don't become winners (Motion), volume is a hit-rate game, but only if the creatives are diverse enough to count as separate entities.

### Gaps
- No Meta-official creative count or refresh cadence exists.
- The tier-level weekly volume numbers come from secondary summaries. I could not fetch Motion's sub-pages.

---

## 3. Best-performing formats in 2026, hook (first 3 seconds) and safe-zone guidelines

### Takeaway
No universal "best format" exists. Motion's 2026 benchmark stresses that scale, vertical (16 verticals diverge) and season matter more. Still, the 2026 picture is: 9:16 vertical video for Reels/Stories, a strong static/text-image showing (high hit rates in Motion's data), creator-led **partnership ads** as Meta's fastest-growing format ($15B+ run-rate), and multi-asset Flexible format moving into a new "up to 10 assets per ad" workflow. Safe zone for 9:16: keep text and logos out of about the top 14%, bottom 35% and 6% on each side. Put the hook and product in the first 3 seconds.

### Cited Findings
**Format performance**
- Motion 2026: 16 verticals show diverging top formats. "Scale, industry, and season matter more than any universal 'best' format." — [Motion/Runneth](https://runneth.com/library/research/creative-benchmarks-2026/)
- Motion talk page hit rates (as quoted in a search summary; I could not fetch the page to verify): Text-only 11.60%; Product image with text 8.75%; Lifestyle-product image 7.59%; UGC 7.56%. — [Motion talk page](https://runneth.com/library/talk/meta-ads-in-2026-how-many-creatives-do-you-actually-need-to-launch/) (UNVERIFIED)
- Partnership ads: grew >97% YoY to a >$15B annual revenue run-rate (Q3 2026 earnings call, Oct 2026). The Q1 2026 run-rate was about $10B. — [exchange4media](https://www.exchange4media.com/digital-news/metas-creator-led-ads-hit-15-billion-run-rate-surging-97-yoy-cfo-susan-li-159359.html); [PPC Land Q1 2026](https://ppc.land/meta-q1-2026-56-3b-revenue-as-ai-tools-double-advertiser-adoption/)
- Meta's EMEA white paper: partnership ads cut cost per incremental purchase by 45% in lift tests. A critical review notes some stats in the paper are unsourced. — [PPC Land](https://ppc.land/meta-says-partnership-ads-cut-incremental-purchase-costs-45-in-emea-tests/); [Relevant Audience critique](https://www.relevantaudience.com/meta/meta-partnership-ads-30-percent-45-lower-incremental-cost/)
- Meta's own upgrade announcement (as summarised by eMarketer): partnership ads deliver 19% lower CPA and 13% higher CTR. — [eMarketer](https://www.emarketer.com/content/meta-expands-partnership-ads-turn-creator-content-performance)
- Agentio (vendor; 65,000 ads, $130M spend, Aug 2026): partnership ads vs licensed UGC from the brand handle showed +19% CTR, +10% CVR and −5% CPA. CPA was −63% in Search placements but +25% in Stories. — [Netinfluencer](https://www.netinfluencer.com/meta-partnership-ads-outperform-licensed-ugc-across-130m-usd-in-ad-spend-report-finds/); [Martechvibe](https://martechvibe.com/article/creator-ads-deliver-19-higher-ctr-on-meta-partnership-ads)
- Billo (vendor, Aug 2026): its creator ads ran at 11% lower CPA than other video in the same accounts ($82 vs $92). — [Billo](https://billo.app/?p=54984)
- Meta advises against running partnership ads alone. Put them in the same ad set as business-as-usual ads, or in the same campaign with Advantage campaign budget on. — [Relevant Audience on Meta white paper](https://www.relevantaudience.com/meta/meta-partnership-ads-30-percent-45-lower-incremental-cost/)
- Flexible format / Dynamic Creative are expected to be replaced by a new workflow that allows up to 10 images/videos per ad (in test, Apr–Jul 2026). — [Jon Loomer](https://www.jonloomer.com/new-creative-workflow-meta-ads/)

**Hooks and safe zones**
- 9:16 safe zone: about 14% top, 35% bottom, 6% each side. One guide says Meta consolidated Facebook Reels/Stories and Instagram Reels/Stories into a single 9:16 safe zone in March 2026. Bottom-margin figures vary across sites (20–35%). — [AdNabu](https://blog.adnabu.com/meta-ads/meta-safe-zones/); [Yosefk](https://yosefk.me/blog/meta-ads-safe-zones-complete-guide-2026/); [Jem Social](https://www.jem.social/blog/instagram-reels-safe-zone)
- Export size conflict: 1080×1920 vs 1440×2560 recommended. Check current Meta specs. — [Cinerads](https://www.cinerads.com/blog/meta-ads-video-creative-best-practices); [Adlibrary](https://adlibrary.com/posts/meta-reels-ads-guide-2026)
- Hook and product within the first 3 seconds. Practical length 15–30 seconds. Measure hook rate as 3-second video plays ÷ impressions. — [Cinerads](https://www.cinerads.com/blog/meta-ads-video-creative-best-practices); [Taylor Sicard](https://taylorsicard.com/blog/meta-ads-creative-benchmarks-2026)
- Design for sound-off viewing (captions, on-screen text). This is a vendor claim that sound-off is still the majority; treat it as directional. — [Adlibrary](https://adlibrary.com/posts/meta-reels-ads-guide-2026)

### Inferences
- A balanced 2026 mix: 9:16 video (UGC/creator, demo, testimonial) + statics (text-led, product-with-text) + partnership ads inside the same ad set or campaign. The statics' strong hit rate suggests static should not be abandoned, especially by smaller accounts.
- Partnership ads perform worse in Stories (Agentio), so placement matters.

### Gaps
- I found no primary Meta 2026 benchmark comparing Reels vs Feed vs carousel vs catalog ad performance.
- Carousel and catalog (Advantage+ catalog) ads have no reliable 2026 performance data in my searches.
- The Motion format hit rates need verification on the original page.

---

## 4. Meta's generative AI creative tools (2025–2026): defaults, opt-in/out, performance

### Takeaway
By Q3 2026, nearly 10 million advertisers were using at least one Meta generative AI creative tool. Video generation adoption rose 25% QoQ. Advantage+ creative "enhancements" (text variations, image expansion, visual touch-ups, overlays, music and more) are **on by default** in new Sales/Leads/App campaigns. Bigger generative features (background generation, image-to-video) are mostly opt-in, but sources conflict on which is which. The June 2026 REI incident, where an AI-generated deformed bike ran for 7 days via auto-enrolment, made "review every enhancement toggle" the standard advice. At Cannes Lions (June 2026), Meta launched an end-to-end AI creative workspace with "Brand Memory." It was still in limited testing at launch.

### Cited Findings
**Adoption and performance (Meta-stated)**
- Q3 2026 earnings (21 Oct 2026): nearly **10 million** advertisers used at least one gen-AI creative tool in the quarter. Video generation adoption rose **25% QoQ**, helped by ready-made videos generated in seconds from one image. — [Motley Fool transcript, 21 Oct 2026](https://www.fool.com/earnings/call-transcripts/2026/10/21/meta-meta-q3-2026-earnings-call-transcript/); [Vanaxity](https://vanaxity.com/insights/meta-q3-2026-earnings)
- Q3 2026: GEM expansion gave +1.7% conversions (off-site) and +9.6% app ad conversions. Generative retrieval on Facebook Feed gave about +2% conversions. These are ranking gains, not creative-tool gains. — [Motley Fool transcript](https://www.fool.com/earnings/call-transcripts/2026/10/21/meta-meta-q3-2026-earnings-call-transcript/)
- Cannes Lions 2026: CMO Alex Schultz said more than 8 million advertisers use Meta's gen-AI creative tools. Meta-stated ROI of $4.13 per ad dollar. — [PPC Land](https://ppc.land/meta-ad-spend-returns-4-13-per-dollar-as-ai-creative-tools-roll-out-at-cannes/)
- Brands using Advantage+ (overall) saw 41% higher blended ROAS and 17% lower new-customer CAC vs manual campaigns (Meta-stated). — [eMarketer / search summary](https://www.emarketer.com/content/meta-expands-partnership-ads-turn-creator-content-performance)
- A "4x ROI" claim for the new AI suite appears in vendor blogs with no primary Meta source. Do not use it. — [Novoads](https://novoads.ai/en/blog/meta-announces-end-to-end-suite-of-ai-advertising-and-marketing-tools)

**Cannes Lions 2026 (22–25 June 2026)**
- End-to-end AI creative solution (launched 23–24 June 2026): one workspace where teams review performance, generate new creative from those insights, and test it. **Brand Memory** learns a brand's identity and tone from past ads. Built-in creative approval workflow, text generation for in-image text, translation. Limited testing with select advertisers; broader rollout described as "coming months." — [MM+M](https://www.mmm-online.com/news/meta-launches-complete-ai-creative-ad-ecosystem/); [Digital Applied](https://www.digitalapplied.com/blog/meta-ai-creative-ads-cannes-lions-2026-advertiser-guide); [Medianews4u](https://www.medianews4u.com/meta-unveils-new-ai-powered-creative-and-creator-tools-at-cannes-lions-2026-to-redefine-advertising-performance/)
- Also announced: a unified creator marketplace hub and a WPP integration (24 June 2026). — [PPC Land](https://ppc.land/meta-amazon-liveramp-brand-control-cracks-open-at-cannes-lions-2026/)
- Major brands remain "precious about their creative assets," so adoption at the top end is limited (analyst Willens). — [PPC Land](https://ppc.land/meta-amazon-liveramp-brand-control-cracks-open-at-cannes-lions-2026/)
- **REI incident (June 2026):** Meta's AI image generation (part of the Advantage+ creative toolkit) was active by default for accounts that hadn't opted out. A deformed AI-generated bicycle ran in an REI Instagram ad for 7 days. The enrolment setting was hard to find (PPC Land, 26 Jun 2026). — [PPC Land](https://ppc.land/meta-amazon-liveramp-brand-control-cracks-open-at-cannes-lions-2026/)
- Fully automated AI campaigns (ad generated from a URL or product image) by end-2026 was Meta's stated goal per a 2025 WSJ report [OLDER, reported not confirmed]. I found no confirmation it is generally available as of Nov 2026. — [Pixis](https://pixis.ai/blog/metas-fully-automated-ads-by-2026-what-performance-teams-should-prepare-for/)

**Advantage+ creative enhancements: defaults**
- Meta's help pages say some enhancements "may be on by default" and can be turned off at any time, without listing which. — [ugcvids.ai quoting Meta](https://ugcvids.ai/blog/meta-advantage-plus-creative-ai-video-what-it-changes)
- On by default (manual opt-out): image expansion, text variations, visual touch-ups, dynamic descriptions, dynamic overlays, profile end cards. Opt-in: background generation, image-to-video, 3D animation. — [MB Adv](https://www.mbadv.agency/meta-ads/advantage-plus-and-ai-automation). Conflict: another source lists 10 default enhancements including music, 3D animation and image templates. — [Leapbuzz](https://leapbuzz.com/blog/meta-advantage-plus-creative-ai/)
- All new Sales, Leads and App campaigns launch with enhancements on (the default flipped from off to on). — [Fyr.ai](https://fyr.ai/metas-advantage-enhancements-is-now-the-default/)
- Some toggles live only in the Advanced preview panel, not the main creative step. — [EngageMax](https://engagemaxmedia.com/meta-advantage-plus-creative-enhancements/)
- Opt-out persistence conflict: one source says opt-outs persist across new campaigns as of March 2026; another says new campaigns reset to defaults with no account-wide switch. In the Marketing API each enhancement is opted out individually. — [Alex Neiman](https://alexneiman.com/advantage-plus-creative-opt-out-decision-framework/); [Inflowave](https://inflowave.io/resources/meta-advantage-plus)
- Muse Image (Meta generative model, reportedly announced 7 Jul 2026) is reportedly rolling into Advantage+ Creative in Q3 2026. This is secondhand and unconfirmed. — [Leapbuzz](https://leapbuzz.com/blog/meta-advantage-plus-creative-ai/)
- Loomer (Jul 2026) recommends "staying open to Advantage+ Creative enhancements" (no per-toggle list). — [Jon Loomer](https://www.jonloomer.com/meta-ads-master-brief/)
- Advantage+ creative video generation beta covered by Loomer. — [Jon Loomer](https://www.jonloomer.com/advantage-plus-creative-video-generation-beta/)

**Other gen-AI features**
- Announced 2 Oct 2025 [OLDER]: Business AI website sales agent (initially US), Business AI in ads (suggested questions open the brand's bot), Meta AI Business Assistant in Ads Manager, virtual try-on (testing), personalized post-click pages (testing), AI sticker CTAs (testing), AI-generated music, AI dubbing/translation of ads, generative HDR video enhancement, persona-based image generation, AI creator recommendations in the Partnership Ads Hub. — [Social Media Today, 2 Oct 2025](https://www.socialmediatoday.com/news/meta-outlines-ai-chatbots-for-websites-ai-music-generation-try-on-custom-ad-text/801848/)
- "Video generation 2.0" (static images into multi-scene videos). An earlier report says nearly 2M advertisers used AI video generation tools [date uncertain, likely 2025]. — [Social Samosa](https://www.socialsamosa.com/news-2/meta-ai-tools-marketers-creators-businesses-10533057); [Influencer Marketing Hub](https://influencermarketinghub.com/meta-ai-ad-updates/)
- AI video voiceover/dubbing reportedly expanded by 11 languages at Cannes 2026. This comes from a single vendor-style blog and is unverified. — [search summary](https://hawky.ai/blog/meta-ads-updates-2026)
- Opinion: AI variations of a single asset can raise creative similarity and dilute diversity. — [Mintec](https://mintec.co/blog/meta-ai-variations-creative-similarity-2026/)

### Inferences
- Recommended stance:
  - **Keep on** the low-risk enhancements that create delivery variety (text variations, music, image expansion, Reels-specific adaptations).
  - **Review or turn off** brand-risky generative ones (background generation, AI image generation of product/people, 3D animation, image-to-video) for brands with strict guidelines, regulated categories or product-accuracy needs, until each has been previewed.
  - Re-check toggles on **every** new campaign and in the Advanced preview panel, given the conflicting reports on persistence.
- AI-generated variants of one concept likely count as the same creative (see Section 1). Use gen-AI to adapt formats and localise, not as a substitute for distinct concepts.

### Gaps
- No official Meta list of current default-on enhancements was retrievable.
- No independent performance data for individual gen-AI features (background gen, video gen, virtual try-on).
- General-availability status of the Cannes 2026 end-to-end workspace / Brand Memory as of Nov 2026 is unconfirmed.
- AI virtual try-on: no 2026 status update found (last seen in testing, Oct 2025).

---

## 5. Creative testing frameworks and creative analytics (2026)

### Takeaway
Top practitioners test **concepts first, then iterate** on winners (hooks, formats, personas). They use Meta's native Creative Testing tool, which splits budget evenly inside a live ad set with no auction overlap, for structured comparisons of 2–5 (up to 10) ads with adequate budget. Analytics focus on hook rate, hold rate, CTR, spend share (the auction's "verdict") and the new Creative diversity rating. Meta's own creative-insights API metrics are still limited to a pilot.

### Cited Findings
- Meta's Creative Testing tool runs inside the active ad set, spends budget evenly with no auction overlap, and works best with "two to five ads (possibly up to 10)." Warning: "five ads splitting $50/day won't generate meaningful purchase data." Loomer sometimes starts new ad sets with a test at 100% of budget, but less often since "Push Delivery" exists (Jul 2026). — [Jon Loomer, Master Brief](https://www.jonloomer.com/meta-ads-master-brief/); [Jon Loomer, Creative Testing Tool](https://www.jonloomer.com/meta-creative-testing/)
- Loomer advises testing different formats, creative themes, customer profiles and messaging angles, rather than micro-variants. — [Jon Loomer](https://www.jonloomer.com/meta-creative-testing/)
- Motion's methodology treats cumulative spend on a creative as "the auction's running verdict." A winner is ≥10× account median spend and ≥$500, which equals the 92.3rd percentile of the ratio-to-median distribution. — [Motion/Runneth](https://runneth.com/library/research/creative-benchmarks-2026/); [Methodology](https://motionapp.com/library/research/creative-benchmarks-2026/methodology)
- Post-Andromeda testing playbook (TheOptimizer, 2026): test in-campaign rather than in isolated testing campaigns, by concept. — [TheOptimizer](https://theoptimizer.io/blog/how-to-test-ad-creatives-on-meta-after-the-andromeda-update-2026-playbook)
- Iteration loop: build diversity in phases, publish, let results guide the next phase. — [Jon Loomer](https://www.jonloomer.com/meta-ads-master-brief/)
- Creative-insights metrics in the Insights API are being piloted (since June 2026) with a small number of agencies; not widely available. — [Relevant Audience](https://www.relevantaudience.com/meta/meta-ad-creative-diversification-same-hook-same-ad/)
- Hook rate = 3-second plays ÷ impressions, a standard creative KPI in 2026 benchmarks. — [Taylor Sicard](https://taylorsicard.com/blog/meta-ads-creative-benchmarks-2026)
- The Cannes 2026 workspace explicitly combines performance review, generation and testing in one loop, which is Meta productising the iteration loop (limited test). — [MM+M](https://www.mmm-online.com/news/meta-launches-complete-ai-creative-ad-ecosystem/)

### Inferences
- A workable 2026 framework:
  1. Each sprint, brief 3–5 distinct concepts (persona/angle/format).
  2. Launch them in the main scaling ad set, or via the Creative Testing tool with enough budget for about 50 conversions per variant if possible.
  3. Judge by spend share + CPA/ROAS + hook/hold rate after 7–10 days.
  4. Iterate on winners with new hooks/formats; kill losers.
  5. Watch the Creative diversity column.

### Gaps
- I did not obtain 2026-specific frameworks from Savannah Sanchez, Barry Hott, Dara Denney or Foreplay (search budget exhausted).
- No Meta-published guidance on minimum budget per variant in the Creative Testing tool.

---

## 6. Copy best practices and Meta's AI chat / Business AI features

### Takeaway
Use all **5 primary text and 5 headline** options at varying lengths. Keep them in the same persona and angle as the visual, so text variation doesn't dilute the concept. Primary text shows about 125 characters before "See more". Headlines are capped at about 40 characters, with about 27 visible on mobile. Meta's AI Business Assistant in Ads Manager (launched Oct 2025) is linked by Meta to about 5% more conversions at the same CPA among adopters (Q3 2026).

### Cited Findings
- "Using all five primary text and headline options at varying lengths." Keep text variations similar in style, persona or angle so results aren't diluted (Loomer, Jul 2026). — [Jon Loomer, Master Brief](https://www.jonloomer.com/meta-ads-master-brief/); [Recommended Ad Copy Length](https://www.jonloomer.com/qvt/recommended-ad-copy-length/)
- Up to 5 options each for primary text, headline and description per ad. — [Adsuploader](https://adsuploader.com/blog/meta-ad-copy-specs)
- Primary text: about 125 visible characters before truncation (Meta reportedly recommends 125 characters / 1–3 lines; another source cites 50–150). Headline: 40-character recommendation, about 27 visible on mobile. Description: 25–30 characters, shown on limited placements. — [LetterCounter](https://lettercounter.org/blog/facebook-instagram-ads-character-limits/); [Shopify](https://www.shopify.com/pk/blog/facebook-ad-sizes); [Adsuploader](https://adsuploader.com/blog/meta-ad-copy-specs)
- In-image text generation and translation were part of the Cannes 2026 announcements. — [Digital Applied](https://www.digitalapplied.com/blog/meta-ai-creative-ads-cannes-lions-2026-advertiser-guide)
- **Meta AI Business Assistant** (announced 2 Oct 2025 [OLDER]): answers ad/post performance questions in Ads Manager and helps with account issues (disabled accounts, spend limits). — [Social Media Today](https://www.socialmediatoday.com/news/meta-outlines-ai-chatbots-for-websites-ai-music-generation-try-on-custom-ad-text/801848/)
- Q3 2026 (21 Oct 2026): advertisers who adopted Meta AI Business Assistant generated almost **5% more conversions at the same cost per conversion** and raised ad spend 9% vs similar non-adopters (Meta's own comparison). — [Motley Fool transcript](https://www.fool.com/earnings/call-transcripts/2026/10/21/meta-meta-q3-2026-earnings-call-transcript/)
- **Business AI**: a free customizable sales agent for business websites (initially US, Oct 2025). Business AI in ads lets users tap suggested questions that open the brand's bot. — [Social Media Today](https://www.socialmediatoday.com/news/meta-outlines-ai-chatbots-for-websites-ai-music-generation-try-on-custom-ad-text/801848/); [Social Samosa](https://www.socialsamosa.com/news-2/meta-ai-tools-marketers-creators-businesses-10533057)

### Inferences
- Text variations with text-variations enhancement enabled give Meta delivery flexibility, but they do not add creative diversity under Andromeda. Diversity must come from the visual concept.
- Business AI availability outside the US (e.g. Indonesia) was not confirmed. Check in-account.

### Gaps
- No primary 2026 Meta document on copy length found. The 125/40/27 figures are long-standing specs repeated by third parties.
- No 2026 independent data on long vs short primary text performance (one vendor benchmark exists: [Webtonic](https://www.webtonic.io/blog/ad-text-optimization-statistics), not reviewed).
- Business AI rollout status by country as of Nov 2026: unknown.
