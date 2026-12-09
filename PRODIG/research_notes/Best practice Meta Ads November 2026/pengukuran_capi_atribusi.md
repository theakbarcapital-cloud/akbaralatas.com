# Meta Ads Measurement, CAPI, Attribution and Reporting (2025 to November 2026)

Research date: 2026-11-30. Most coverage of these changes comes from agency and vendor blogs, not from Meta's own Help Center pages, which the search tools could not reach directly. Each claim has a date and a source. "Not confirmed by Meta" marks claims I could not trace to a Meta primary source.

## 1. Attribution setting changes (view windows, default, engage-through, incremental attribution)

### Takeaway
Meta announced the removal of the 7-day-view and 28-day-view windows on 13 October 2025, and it took effect in the Ads Insights API on 12 January 2026. On 3 March 2026 Meta changed click-through to count only link clicks and replaced "engaged-view" with a 1-day "engage-through" window. Incremental Attribution launched in April 2025 as both an optimization option and a reporting column. Unconfirmed reports say it became compatible with cost caps in December 2025. As of November 2026 the default attribution is 7-day click + 1-day engage-through + 1-day view.

### Cited Findings
**View-window removal (announced 13 Oct 2025, effective 12 Jan 2026)**
- Meta announced the change on 13 Oct 2025, and Chris Cutlip detailed it on Meta's Developer Blog on 16 Oct 2025. It took effect on **12 January 2026**. The removed windows were `7d_view` and `28d_view`. The remaining windows are 1-day click, 7-day click, 28-day click, 1-day engaged view and 1-day view — [PPC Land, 18 Oct 2025](https://ppc.land/meta-restricts-attribution-windows-and-data-retention-in-ads-insights-api/)
- The same change also cut data retention. Unique-count fields (e.g. `unique_actions`) and hourly breakdowns are now limited to 13 months, and frequency breakdowns (`frequency_value`) to 6 months. Total values stay available for 37 months — [PPC Land, 18 Oct 2025](https://ppc.land/meta-restricts-attribution-windows-and-data-retention-in-ads-insights-api/)
- API calls that request a deprecated window reportedly get empty data sets, not errors, so the failure is silent. The 7d_view/28d_view windows were "already gone from Ads Manager" — [Kitchn.io Q2 2026 update](https://www.kitchn.io/blog/meta-marketing-api-q2-2026-update) (vendor blog, not confirmed by Meta)
- Vendors claim reported conversions fell 15–40% after the change. These are vendor estimates and do not agree with each other — [Dataslayer](https://www.dataslayer.ai/blog/meta-ads-attribution-window-removed-january-2026); [Dojo AI](https://www.dojoai.com/blog/meta-ads-attribution-2026-changes-fixes)
- I found no announcement that the removed windows will return as of Nov 2026 — [Dataslayer](https://www.dataslayer.ai/blog/meta-ads-attribution-window-removed-january-2026)

**Click-through redefined; engage-through replaces engaged-view (3 Mar 2026)**
- Meta's quoted wording: "we are changing the definition of click-through attribution for website and in-store conversions to exclusively include link clicks." Likes, comments, shares and saves no longer earn click-through credit — [Jon Loomer, 3 Mar 2026](https://www.jonloomer.com/click-through-attribution-link-click/)
- "Engage-through" replaces engaged-view. It covers the old engaged-view conversions plus conversions after non-link clicks (reactions, comments, shares, saves). It applies to all ad formats and uses a **1-day** window. An engaged video view now needs **5 seconds** of watching (previously 10), or 97% of the video if it is shorter than 5 seconds — [Jon Loomer, 3 Mar 2026](https://www.jonloomer.com/click-through-attribution-link-click/)
- What counts as a link click, per Meta via Loomer: website clicks, app store and deep link clicks, click-to-call, click-to-message, maps/directions, shops, lead forms, Marketplace, Instagram profile link clicks (for profile-visit ads), playables, watch & browse, and embedded off-site video such as YouTube or Vimeo — [Jon Loomer](https://www.jonloomer.com/click-through-attribution-link-click/)
- The default setting is now **7-day click + 1-day engage-through + 1-day view**. Conversions that come 2–7 days after a non-link click are no longer counted. Remarketing-heavy advertisers, and those who had engaged-view turned off, are hit hardest — [Jon Loomer](https://www.jonloomer.com/click-through-attribution-link-click/)
- Some sources say the rollout ran gradually from late March into April 2026. Meta says billing is unchanged — [Pigeon Digital](https://www.pigeondigital.com/insight/meta-attribution-changes-2026-link-click-incremental); [search summary of Lucid Media / Causality Engine coverage](https://www.lucidmedia.co.nz/blog/meta-ads-march-2026-attribution-update/)
- Trade coverage of the change: [Search Engine Land](https://searchengineland.com/meta-introduces-click-and-engage-through-attribution-updates-470629), [AdExchanger](https://www.adexchanger.com/social-media/meta-has-a-new-way-to-measure-social-engagement-because-clicks-dont-cut-it/), [eMarketer](https://www.emarketer.com/content/meta-adds-engage-through-attribution-data-social-ads)
- Jon Loomer ran a separate test which suggested that click attribution may not strictly require an outbound link click in practice — [Jon Loomer, "My Click Attribution Test"](https://www.jonloomer.com/qvt/my-click-attribution-test/)

**Incremental Attribution (launched April 2025)**
- Meta introduced Incremental Attribution in Ads Manager in **April 2025**. It works two ways:
  - (a) as an optimization model, chosen under the performance goal when creating a campaign;
  - (b) as a reporting column, found under Compare Attribution Settings.
  - Eligible objectives are Sales, Conversions and Product Catalog Sales. Meta said its tests from Jan to Jun 2024 showed an average improvement of more than 20% in incremental conversions — [Jonathan Snow blog, 21 Apr 2025](https://www.blog.jonathansnow.com/p/meta-s-launch-of-incremental-attribution-optimize-measure-2025)
- Snow analysed one account's spend from 1–21 Apr 2025. He found 37.7% of 7dc/1dv purchases and 12% of 7-day-click purchases were not incremental, and that 1-day click missed 9.4% of incremental purchases. These are results from one account, not benchmarks — [Jonathan Snow](https://www.blog.jonathansnow.com/p/meta-s-launch-of-incremental-attribution-optimize-measure-2025)
- Reporting data is retroactive to 1 Apr 2025 — [search summary citing incremental attribution guides](https://adsuploader.com/blog/meta-incremental-attribution) (not confirmed by Meta)
- At launch it could not be combined with cost caps or bid caps. It reportedly became compatible with **cost caps in December 2025** without an announcement — [Pigeon Digital](https://www.pigeondigital.com/insight/meta-attribution-changes-2026-link-click-incremental) (single source; the byline date is inconsistent; not confirmed by Meta)
- One known limitation: the model uses only Meta data, so Meta is still "grading its own homework" — [WorkMagic](https://www.workmagic.io/blog/incremental-attribution-meta); [Stella](https://www.stellaheystella.com/blog/metas-new-incremental-attribution-model-a-step-forward-or-a-step-back)

### Inferences
- From January 2026, any year-over-year comparison that used 7dc/28dc+7dv or 28dv data breaks. Rebaseline from Jan 2026, and again from March 2026, because of the click definition change.
- For a digital-product store selling from website landing pages, keep the default of 7-day click + 1-day engage-through + 1-day view for optimization. Use Compare Attribution Settings to add columns for 1-day click, 7-day click only and Incremental. "7-day click only" is the most conservative number that is easy to check against backend sales.
- Try Incremental Attribution as an optimization setting in an A/B test (Experiments) against standard attribution, rather than switching everything at once. Bid caps are still likely incompatible.

### Gaps
- I could not reach Meta's Help Center article on the March 2026 change or the Developer Blog post from Oct 2025. Dates come from Loomer and PPC Land, which quote Meta.
- I found no official Meta confirmation that Incremental Attribution became compatible with cost caps in December 2025.
- I found no further attribution-setting changes between April and November 2026 beyond those listed in Section 2.

## 2. Reporting metric changes 2025–2026

### Takeaway
2026 brought several API and Ads Manager reporting changes beyond attribution:
- data retention caps (Jan 2026);
- opt-in limits on some breakdowns (Aug 2026);
- a creative asset breakdown and a partnership-creator breakdown (Oct–Nov 2026);
- retirement of `total_video_consumption_rate` in v27 (Nov 2026);
- Nielsen measurement moving to Comscore (Mar 2026).

Many of these come from a single tracker blog and need checking.

### Cited Findings
- **12 Jan 2026:** retention limits of 13 months for unique and hourly breakdowns and 6 months for frequency breakdowns — [PPC Land](https://ppc.land/meta-restricts-attribution-windows-and-data-retention-in-ads-insights-api/)
- **3 Mar 2026:** engaged video view threshold changed from 10s to 5s (see Section 1) — [Jon Loomer](https://www.jonloomer.com/click-through-attribution-link-click/)
- **Mar 2026:** Nielsen measurement moved to Comscore — [AdsUploader updates tracker](https://adsuploader.com/blog/meta-ads-updates) (single source; not confirmed by Meta)
- **6 Aug 2026:** the `impression_device`, hourly-stats and `frequency_value` breakdowns in the Ads Insights API return data only for opted-in accounts. Other accounts get an empty array, not an error — [AdsUploader tracker](https://adsuploader.com/blog/meta-ads-updates) (single source)
- **15 Oct 2026:** "Aggregated View Time", a weekly brand-time metric, is in alpha — [AdsUploader tracker](https://adsuploader.com/blog/meta-ads-updates)
- **27 Oct 2026:** Ads Manager added a creative asset breakdown (Media). It excludes carousel and collection ads and does not yet support custom conversions — [AdsUploader tracker](https://adsuploader.com/blog/meta-ads-updates)
- **27 Oct 2026:** the v26.0 removals reached all API versions. `date_format` and root `?ids=` requests now return errors — [AdsUploader tracker](https://adsuploader.com/blog/meta-ads-updates)
- **4 Nov 2026:** Marketing API v27.0 retired `total_video_consumption_rate`, with no replacement — [AdsUploader tracker](https://adsuploader.com/blog/meta-ads-updates)
- **5 Nov 2026:** Ads Insights added a partnership ads breakdown by creator handle (`pa_creator_ig_handle`). Conversions are not supported yet — [AdsUploader tracker](https://adsuploader.com/blog/meta-ads-updates)
- **API versions:**
  - v24.0 was released 8 Oct 2025 and blocks creation of new legacy campaigns.
  - From v25 (18 Feb 2026, all versions from 19 May 2026), Advantage+ Shopping and Advantage+ App campaigns can no longer be created or updated via the API — [PPC Land summary via search](https://ppc.land/meta-deprecates-legacy-campaign-apis-for-advantage-structure/)
  - The v24 sunset date is reported inconsistently: 6 Oct 2026 versus 10 Nov 2026 — [AdsUploader](https://adsuploader.com/blog/meta-ads-updates); [MaxQualityLeads](https://www.maxqualityleads.com/blog/meta-marketing-api-v24-deprecation)

### Inferences
- If a store's dashboard pulls Meta data through the API (e.g. an MCP or ETL tool), it should run on v25 or later and request only the windows `1d_click`, `7d_click`, `28d_click`, `1d_view` and `1d_ev`. Requests for removed windows fail silently, returning empty data rather than an error.
- Reports that need long histories of reach or frequency must be exported and stored locally, because the API now forgets unique and frequency data after 13 or 6 months.

### Gaps
- I found no reliable source on changes to the definition of "link clicks" or "landing page views" in 2025–2026, beyond the attribution-level link-click redefinition. I found no evidence that the LPV definition changed.
- Most items in the Aug–Nov 2026 list come from one tracker, AdsUploader. I could not cross-check them against developers.facebook.com changelogs.

## 3. Conversions API (CAPI) best practices in 2026

### Takeaway
Meta's documented basics are unchanged:
- send events in real time;
- use the same `event_name` in Pixel and CAPI;
- deduplicate with `event_id` (or `external_id` + `fbp`);
- send `action_source`, `event_source_url` and `client_user_agent`;
- add hashed email and phone, IP, fbp and fbc to raise Event Match Quality (EMQ).

2026 added three Meta-run layers that change how many conversions get reported:
- one-click Meta-managed CAPI (live 27 Apr 2026);
- the AI-enhanced Pixel (announced 15 Apr 2026, on by default after a 30-day notice);
- on-device conversion measurement (on by default from 12 Nov 2026, not in the EU or UK).

The separate Offline Conversions API was retired in May 2025; offline events now go through the main CAPI.

### Cited Findings
**Meta's documented best practices**
- **Deduplication:** use the same `event_name` for Pixel and CAPI, and include `event_id`, or `external_id` + `fbp`. Meta recommends sending all of them — [Meta Developers, CAPI Best Practices](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices)
- **Freshness:** send events when they happen. Real-time or near-real-time batches help performance. Refresh `fbp` and `fbc` regularly — [Meta Developers](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices)
- **Required fields:** every website event needs `action_source`, `event_source_url` and `client_user_agent`. Send `external_id` and `event_id` with every event. High-value match keys are `em`, `ph`, `client_ip_address`, `fn` and `ln`. Weak combinations such as `fn` + `ge` are invalid. Hash user data yourself unless you use the Business SDK — [Meta Developers](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices)
- **Only matched events** are used for attribution and delivery optimization. Unmatched events count only toward basic measurement — [Meta Developers](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices)
- **EMQ** is scored 0–10 per web event in Events Manager. Meta gives no official target. Vendors commonly suggest 8 or above, which is a vendor guideline, not Meta's — [Meta Developers](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Balistro guide](https://www.balistro.com/guides/conversions-api)
- **Common pitfalls:**
  - generating `event_id` separately on client and server, which produces different IDs and no deduplication;
  - mismatched event name case ("purchase" vs "Purchase");
  - dedup only works within about a 48-hour window.
  - Sources: [Deepclick](https://deepclick.com/resources/blog/meta-conversions-api-setup/); [Marpany](https://marpany.com/en/blog/meta-conversions-api-setup) (vendor guidance)
- **Offline events:** CAPI is the main container. Set `action_source` to a value other than `website`. The Offline Conversions API was discontinued in **May 2025** (Zapier gives 1 May 2025; Meta's v20 changelog says available until 6 May 2025) — [Meta Developers](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices); [Zapier](https://help.zapier.com/hc/en-us/articles/26967162052493-Changes-impacting-Facebook-Offline-Conversions-users); [Jon Loomer](https://www.jonloomer.com/qvt/offline-conversions-api-deprecation-delayed/)

**New Meta-managed tooling in 2026**
- **15 Apr 2026:** Meta announced the AI-enhanced Pixel and one-click Meta-managed CAPI. Existing Pixel owners get a 30-day review notice in Events Manager before the AI enhancement turns on — [Meta Newsroom (LatAm), Apr 2026](https://about.fb.com/ltam/news/2026/04/eliminar-barreras-tecnicas-para-ayudar-a-empresas-de-todos-los-tamanos-a-aprovechar-mas-sus-anuncios/); [AdExchanger](https://www.adexchanger.com/platforms/meta-is-launching-an-easy-button-for-capi/); [PPC Land](https://ppc.land/meta-upgrades-pixel-and-conversions-api-to-close-the-gap-for-small-advertisers/)
- **AI-enhanced Pixel:** adds page and product details (page info, reviews, pricing) to events. Once disabled, it does not turn itself back on. Auto-activation is reported around 30 May 2026, which is not confirmed by Meta. Special ad categories are reportedly excluded, also not confirmed by Meta. One advertiser reported that events doubled after enabling it, which suggests deduplication problems — [PPC Land, 27 Oct 2026](https://ppc.land/meta-pixel-will-count-more-conversions-from-nov-12-unless-advertisers-opt-out/); [Aimerce](https://aimerce.ai/blogs/what-is-meta-pixel-ai-enrichment-full-breakdown-of-the-2026-update); [Affect Group](https://affectgroup.com/blog/meta-s-ai-pixel-enhancements-and-one-click-capi/)
- **One-click CAPI:** live 27 Apr 2026. It mirrors every Pixel event from a Meta-managed server. Meta claims a 17.8% lower average cost per result when it is used with the Pixel — [PPC Land](https://ppc.land/meta-pixel-will-count-more-conversions-from-nov-12-unless-advertisers-opt-out/)
- **On-device conversion measurement**, a Pixel setting called "Measure conversions on customer devices":
  - It is on by default and measurement starts **12 Nov 2026**.
  - It matches some purchases on the shopper's device, using the email or phone the customer gave plus temporary device data.
  - Reported eligibility: the Pixel is installed directly on the page (not in an iframe or image pixel) and the site requires login with email or phone.
  - It is not active in the EU or UK, and attribution windows are unchanged.
  - To opt out per dataset: Events Manager > Data sources > Pixel > Settings.
  - Reported conversions may rise without real sales changing.
  - Sources: [PPC Land, 27 Oct 2026](https://ppc.land/meta-pixel-will-count-more-conversions-from-nov-12-unless-advertisers-opt-out/); [Good Morning Co](https://goodmorningco.com/blog/meta-on-device-conversion-measurement). The eligibility rules come from MetricMaven citing Meta's Help Center, not quoted directly.
- **CAPI Gateway vs Signals Gateway:** CAPI Gateway is a no-code, self-hosted mirror that forwards Pixel events to Meta. Signals Gateway is a broader first-party data hub, with pipelines to Meta CAPI, BigQuery and custom HTTPS, and Meta reportedly steers new setups toward it. Hosting is estimated at $10 to $400+ a month — [AdsUploader](https://adsuploader.com/blog/conversions-api-gateway); [Seresa](https://seresa.io/blog/server-side-tracking/meta-signals-gateway-vs-conversions-api-gateway); [Stape helpdesk](https://stape.io/helpdesk/knowledgebase/how-to-add-meta-capi-gateway-in-signals-gateway) (vendor sources)

**Health and financial data limits on the Pixel**
- Starting **Jan–Feb 2025** (sources disagree on the month), Meta restricted data sources it classed as health and wellness, meaning those "associated with medical conditions, specific health statuses, or provider/patient relationships". Restricted accounts cannot track or optimize mid- and lower-funnel standard events such as AddToCart and Purchase. Custom events stay available except in the strictest tier — [Search Engine Land](https://searchengineland.com/meta-ads-restrictions-health-wellness-campaigns-453094); [Triple Whale](https://www.triplewhale.com/blog/meta-health-and-wellness-brands); [Elevar docs](https://docs.getelevar.com/docs/navigating-metas-restricted-events); [Marketing Brew, 9 Dec 2024](https://marketingbrew.com/stories/2024/12/09/meta-plans-crackdown-on-health-related-user-data)
- **Tiers** (vendor descriptions, which vary):
  - Core Setup blocks custom parameters and strips URLs back to the domain.
  - The middle tier blocks purchase-stage events.
  - The severe tier blocks all event data.
  - Sources: [SagaPixel](https://sagapixel.com/meta-ads/facebook-ads-3-tiers/); [Aimerce](https://www.aimerce.ai/blogs/can-health-and-wellness-restrictions-limit-what-your-meta-pixel-can-do)
- Switching to CAPI does **not** get around the restriction, and a new Pixel on the same domain is usually flagged again within days. Meta's Business Tools Terms bar event and audience names that imply health or financial information — [Zappush](https://www.zappush.com/blog/meta-pixel-health-wellness-restrictions-2026-myth-vs-reality) (vendor)

### Inferences
- **Recommended stack for a digital-product store with its own transaction database:**
  - (1) Meta Pixel in the page head (direct install, not an iframe, so on-device measurement can work where eligible).
  - (2) Server-side CAPI Purchase events sent from the payment-confirmed webhook in the store's backend, not from the thank-you page. Use the order or transaction ID as `event_id` and send the same ID from the browser Pixel's Purchase event.
  - (3) Send hashed `em` and `ph` (normalise phone numbers to E.164 format such as 62xxxxxxxx before hashing), `external_id` (a hashed customer ID), `client_ip_address`, `client_user_agent`, `fbp` and `fbc`. Capture fbc from `fbclid` on landing and store it with the order.
  - (4) Aim for EMQ of at least 8 on Purchase (a vendor guideline) and confirm deduplication in Events Manager.
  - (5) Send `value` and `currency` (IDR) on Purchase.
  - (6) One-click CAPI or CAPI Gateway is enough for a small store without engineering resources. For a store that already has its own backend, direct server-to-server CAPI gives more control and better matching, because it includes backend-only data such as phone numbers and confirmed payment status.
- Review the AI-enhanced Pixel and on-device measurement toggles in Events Manager. Keep them on, but watch for inflated reported purchases against the backend database (see Section 6).
- If any products touch health, wellness or personal finance (e.g. diet, mental health or debt e-books), check Events Manager for a restriction notice. Name events and custom conversions neutrally.

### Gaps
- I found no official Meta EMQ target number.
- I found no official Meta documentation in this research on the scope of Signals Gateway in 2026 or on whether CAPI Gateway is being phased out.
- The auto-activation date of the AI-enhanced Pixel and its exclusion of special ad categories are not confirmed by Meta.
- It is unknown whether conversions recovered on-device feed optimization and bidding or only reporting, as of 27 Oct 2026.

## 4. Privacy and signal loss: iOS, link tracking, sensitive categories, EU less-personalized ads, Southeast Asia

### Takeaway
Safari 26 (Sept 2025) turned on Advanced Fingerprinting Protection for all browsing. Whether `fbclid` is stripped in normal browsing is disputed; the better-supported reading is that it is stripped only in Private Browsing, Mail and Messages unless the user opts in. That makes server-side capture of fbc and first-party identifiers more important. In the EU, Meta offered a new less-personalized ads choice from January 2026 under the DMA, and the appeal over the €200M fine is still open. Indonesia's PDP implementing regulation (GR 33/2026) was issued on 16 July 2026 and takes effect on 16 January 2027. It tightens consent rules.

### Cited Findings
- **iOS 26 / Safari 26:**
  - Several sources report Advanced Fingerprinting Protection is on by default in all Safari browsing — [WITHIN](https://www.within.co/blog/ios-26/); [Seresa](https://seresa.io/blog/data-loss/safari-26-enabled-fingerprinting-protection-for-everyone-what-actually-changed)
  - Vendors claim `fbclid` and `gclid` are stripped in all browsing — [Seresa](https://seresa.io/blog/data-loss/ios-26-is-quietly-deleting-your-gclid-and-fbclid-before-the-page-loads)
  - **Contradicted by** 9to5Mac (stripping applies only in Private Browsing and in links opened from Mail or Messages), TAGGRS testing in Jan 2026 (fbclid passes through in regular browsing) and Improvado (Safari 26 does not automatically remove fbclid) — [9to5Mac, 1 Sep 2025](https://9to5mac.com/2025/09/01/security-bite-my-favorite-privacy-features-in-ios-26/); [TAGGRS](https://taggrs.io/safari-26-tracking-changes/); [Improvado](https://improvado.io/blog/ios-26-link-tracking-protection-attribution)
  - Users can opt in to stripping for all browsing (Settings > Safari > Advanced > Advanced Tracking and Fingerprinting Protection > All Browsing) — [Taggrs](https://taggrs.io/safari-26-tracking-changes/)
- **Sensitive categories (2025):** health and wellness lower-funnel event restrictions began Jan–Feb 2025. Meta also disables custom audiences, lookalikes and custom conversions that reference sensitive health or financial traits — [Search Engine Land](https://searchengineland.com/meta-ads-restrictions-health-wellness-campaigns-453094); [Jetfuel](https://jetfuel.agency/meta-health-wellness-ad-restrictions-2026/). Vendors expect the limits to extend to Lead, Schedule and CompleteRegistration during 2026; this is speculation, not confirmed by Meta — [search summary of vendor blogs](https://coast.studio/blog/meta-ads-health-wellness-restrictions-playbook)
- **EU less-personalized ads:**
  - The EC fined Meta €200M under the DMA in Apr 2025, and Meta appealed on 4 Jul 2025.
  - Meta committed to give EU users a choice between fully personalized ads and an option using "significantly less personal data", presented from **January 2026**. In Dec 2025 the EC called it "a very good step forward" — [EU Reporter, 10 Dec 2025](https://www.eureporter.co/business/digital-single-market/2025/12/10/meta-commits-to-give-eu-users-choice-on-personalized-ads-under-dma/); [Anadolu](https://www.aa.com.tr/en/europe/meta-agrees-to-offer-less-personalized-ad-option-for-eu-users/3765367)
  - Meta's 10-Q for Q3 2026 warns that further changes may be imposed during the appeal — [Meta 10-Q, period ending 30 Sep 2026](https://www.sec.gov/Archives/edgar/data/0001326801/000162828026066773/meta-20260930.htm)
  - The AI Pixel's on-device measurement is excluded in the EU and UK — [PPC Land](https://ppc.land/meta-pixel-will-count-more-conversions-from-nov-12-unless-advertisers-opt-out/)
- **Meta data use (Jun–Jul 2026):** Meta replaced the "Your activity off Meta technologies" control. From July 2026, data shared via Pixel and CAPI can also shape Feed recommendations and Meta AI responses. Meta says no new data is collected — [AdsUploader tracker](https://adsuploader.com/blog/meta-ads-updates) (single source)
- **Indonesia:**
  - GR 33/2026 on Personal Data Protection was issued 16 Jul 2026 and takes effect 16 Jan 2027.
  - Consent must be unambiguous and may not be bundled with general terms.
  - Each of the six lawful bases has its own documentation duties.
  - It applies extraterritorially.
  - Controllers have 72 hours to act on a request to withdraw consent.
  - The PDP Authority had not been set up as of PwC's publication.
  - Sources: [PwC Indonesia](https://www.pwc.com/id/en/pwc-publications/services-publications/digital-publications/government-regulation-33-2026-personal-data-protection.html); [Hogan Lovells](https://www.hlc.com/en/publications/indonesias-personal-data-protection-law-implementing-regulation-arrives-quietly); [Rajah & Tann](https://www.rajahtannasia.com/viewpoints/pdp-law-updates-the-pdp-implementing-regulation-is-out-and-it-clarifies-some-key-questions-under-indonesias-pdp-law/); [RSM Indonesia, 18 Sep 2026](https://www.rsm.global/indonesia/en/node/439)

### Inferences
- For Southeast Asian (Indonesian) advertisers, the EU-only restrictions (on-device measurement exclusion, less-personalized ads) do not apply. Indonesian audiences therefore keep fuller Meta signal than EU audiences, and on-device measurement is active for Indonesia where eligible.
- iOS and Safari signal loss still applies to Indonesian iPhone users. Capturing `fbclid` and fbc server-side at landing, and keeping hashed email and phone from checkout, protects matching.
- Before 16 Jan 2027, Indonesian stores should add a clear privacy notice and an unbundled consent flow that covers sharing data with Meta (Pixel and CAPI hashed PII). They should also document the lawful basis. This is an inference: no source addresses pixels under GR 33/2026 directly.

### Gaps
- Apple's own documentation on Link Tracking Protection scope in Safari 26 was not checked, and sources conflict.
- I found no sources on other Southeast Asian regimes (Malaysia, Thailand, Vietnam, the Philippines) in relation to ad tracking.
- Uptake figures for EU less-personalized ads, or their effect on advertiser performance, were not found.

## 5. Incrementality and lift testing

### Takeaway
Meta's 2026 guidance has three parts:
- use Conversion Lift or A/B tests for truth, as its Oct 2026 peak-season guide recommends;
- use Lift results to calibrate attribution and MMM, per its 12 Nov 2026 guide on setting budgets with incrementality;
- use Incremental Attribution for day-to-day optimization.

Meta's own published Conversion Lift guidance recommends at least $5,000 and 28 days. Robyn is still open source (MIT, R 3.12.1, Python in beta), but Meta appears to have deprioritized it compared with Google's Meridian.

### Cited Findings
- **22 Oct 2026:** Meta's peak-season guide recommends measuring with an A/B test or Conversion Lift — [AdsUploader tracker](https://adsuploader.com/blog/meta-ads-updates)
- **12 Nov 2026:** Meta published a guide on using incrementality to set budgets. It recommends using Conversion Lift results to calibrate attribution and marketing mix models — [AdsUploader tracker](https://adsuploader.com/blog/meta-ads-updates) (Meta's guide itself not retrieved)
- **Conversion Lift thresholds:**
  - Sources quote Meta's setup page: "We recommend a minimum budget of $5,000 USD and a duration of at least 28 days." Self-serve eligibility reportedly needs a campaign from the past year with at least $5,000 spend and at least 500 conversions.
  - Agency estimates are far higher ($30–50k or more).
  - One source says Meta publishes no minimum at all.
  - Sources: [search summary of Initiators Media / Tofu Ads / SignalBridge](https://initiatorsmedia.com/blog/how-incrementality-testing-works-conversion-lift-minimum/); [Tofu Ads](https://tofuads.com/resources/meta-conversion-lift-study-b2b-lead-ads) — conflicting
- **Incremental Attribution** (see Section 1): it is Meta's modeled incrementality and uses only Meta data — [Jonathan Snow](https://www.blog.jonathansnow.com/p/meta-s-launch-of-incremental-attribution-optimize-measure-2025)
- **Robyn:**
  - Robyn has an MIT licence. Meta released a Python beta on 19 Dec 2024 and said it is "committed to maintaining" it — [Meta Developers blog, 19 Dec 2024](https://developers.facebook.com/blog/post/2024/12/19/announcing-the-python-version-of-project-robyn/); [GitHub](https://github.com/facebookexperimental/Robyn)
  - AdExchanger, citing vendors and agencies, reports Meta "has stopped pushing Robyn" and it has been "outpaced by Meridian" — [AdExchanger](https://www.adexchanger.com/marketers/googles-meridian-and-metas-robyn-a-gift-to-measurement-or-trojan-horses/)
  - Robyn's creator Gufeng Zhou joined Fospha on 7 Oct 2026 — [search result press release](https://www.webull.com/news/15707306835641344)

### Inferences
- A small digital-product store spending less than about $5k a month should rely on three cheaper methods:
  - (a) Meta A/B tests (Experiments) comparing setups, such as Incremental vs standard attribution;
  - (b) geo or holdout tests, for example pausing Meta in one region or for one or two weeks and watching backend sales;
  - (c) the Incremental Attribution column, used as a directional "true lift" figure.
- Full MMM (Robyn or Meridian) needs about two or more years of weekly data across several channels, so it is rarely worth it for a single-channel store.

### Gaps
- Meta's Nov 2026 incrementality budgeting guide and Conversion Lift Help Center page were not retrieved directly. The thresholds come from secondary quotes.
- I found no evidence of Meta lowering Lift minimums in 2025–2026.
- Third-party incrementality tools (e.g. Haus, Measured, Fospha, Northbeam) were not researched in depth within the tool budget.

## 6. Reconciling Meta-reported conversions with backend sales

### Takeaway
Several factors push Meta-reported purchases away from backend orders:
- view-through and engage-through credit;
- modeled conversions;
- the AI-enhanced Pixel and on-device recovery, which may inflate reported numbers from Nov 2026;
- duplicate events;
- timing (Meta credits by impression or click date, while the backend records by transaction date).

Reconcile with a fixed attribution column (7-day click), order-ID-based deduplication and a backend "blended" metric (total revenue ÷ total Meta spend), then calibrate with lift or holdout tests.

### Cited Findings
- On-device measurement "may raise reported conversions even if sales haven't changed". Yiqi Wu suggests comparing Meta-attributed sales with backend (Shopify) orders and opting out only if the numbers can't be reconciled: "I wouldn't opt out by default" — [PPC Land, 27 Oct 2026](https://ppc.land/meta-pixel-will-count-more-conversions-from-nov-12-unless-advertisers-opt-out/)
- The AI-enhanced Pixel was linked to events appearing to double, pointing to deduplication problems — [Affect Group](https://affectgroup.com/blog/meta-s-ai-pixel-enhancements-and-one-click-capi/)
- Use Compare Attribution Settings or Breakdown by Attribution to see how much credit comes from click, engage-through and view — [Jon Loomer](https://www.jonloomer.com/click-through-attribution-link-click/)
- One account analysis found 37.7% of 7dc/1dv purchases were non-incremental (single account) — [Jonathan Snow](https://www.blog.jonathansnow.com/p/meta-s-launch-of-incremental-attribution-optimize-measure-2025)
- Meta says only matched CAPI events count toward attribution, and that an `event_id` shared between Pixel and CAPI prevents double counting — [Meta Developers](https://developers.facebook.com/documentation/ads-commerce/conversions-api/best-practices)

### Inferences (recommended reconciliation workflow for a store with its own transaction database)
1. **Tie every Meta Purchase to an order ID.** Send `event_id` = order ID (and `order_id` in custom_data) from both Pixel and CAPI. Fire CAPI only on confirmed payment status (paid or settled, not pending).
2. **Capture attribution keys in the order record.** Store `fbclid` and `fbc`, `fbp`, UTM parameters (utm_source=facebook, utm_campaign={{campaign.name}}, utm_content={{ad.name}} via Meta's URL dynamic parameters) and landing timestamp. This gives a deterministic "last Meta click" view that does not depend on Meta.
3. **Weekly reconciliation table** with these columns:
   - Meta spend;
   - Meta Purchases (7-day click);
   - Meta Purchases (default 7dc + 1d engage-through + 1dv);
   - Meta Purchases (Incremental);
   - backend orders with a Meta UTM or fbclid;
   - total backend orders and revenue.
   Track the ratio of Meta 7dc to backend UTM-attributed orders. Expect Meta to be higher than UTM, because UTM misses cross-device and view-through conversions. A sudden jump, such as after 12 Nov 2026, signals on-device or AI-pixel inflation or broken deduplication.
4. **Use blended MER/ROAS as the north-star metric:** total backend revenue ÷ total Meta spend, plus new-customer revenue. Use Meta columns only to compare campaigns and ads with each other.
5. **Align timezones and dates:** set the ad account timezone to match the backend (WIB), and remember that Meta reports conversions on the ad-interaction date by default.
6. **Watch Events Manager diagnostics** (dedup rate, EMQ, event drops) every week, and especially after Meta turns on new defaults such as the AI-enhanced Pixel (spring 2026) and on-device measurement (12 Nov 2026).
7. **Calibrate quarterly** with a holdout or A/B test. Apply the resulting incrementality factor to Meta-reported ROAS when deciding budgets, as Meta's own 12 Nov 2026 guide recommends for calibration.

### Gaps
- I found no Meta-published reconciliation methodology for advertisers with their own backend. The workflow above is synthesized from the findings plus standard practice.
- I found no figures on how large on-device or AI-pixel uplift is in practice as of 30 Nov 2026; it is too recent.
