# Minimalist — Skincare Discovery & Product Fit

*An independent product research and strategy case study exploring how a science-backed skincare brand can reduce customer uncertainty during product discovery.*

> Independent case study. Not affiliated with Minimalist. Publicly available research and proposed product concepts; no internal company data.

Labels used: **Verified public fact · Customer-reported observation · Research hypothesis · Proposed solution · Illustrative example · Primary research pending**

## 1. Key finding
The brief assumed a guided discovery tool would be new. Public pages (retrieved 8 Dec 2026) show Minimalist already has shop-by-concern and shop-by-ingredient navigation, an AI assistant ("Clare") described as offering personalised routines, ingredient insights and product recommendations, a Skin Insights image analyzer, order tracking and AI WhatsApp support. So the project is reframed: **where do customers still lack confidence despite these tools, and is the decision point (the product page) the right place to intervene?**

## 2. Research status (be explicit)
| Source | Status |
|---|---|
| [About page](https://beminimalist.co/pages/about) | Read |
| [AI assistant page](https://beminimalist.co/pages/minimalist-ai-assistant) | Read |
| Google Play / App Store listings and reviews | **Not yet reviewed** |
| Three Reddit threads | **Not accessible to my tools; read manually** |
| The Derma Co., Dot & Key, Deconstruct | **Not yet reviewed** |
| Customer interviews | **Primary research pending** |

The five starting signals (suitability varies, discovery help, packaging, delivery/support, trust) remain **research hypotheses**. Before publishing, read the Reddit and app-review sources yourself and add only paraphrased or properly attributed customer-reported observations with links and dates.

## 3. Problem definition
- **Problem:** customers may be unsure whether a product fits their routine at the moment of decision, even with general discovery tools available.
- **JTBD:** when I'm about to add a product, help me judge whether it suits my goal and routine so I can buy or skip with confidence.
- **Root-cause hypotheses:** tools sit outside the product page; routine context isn't carried into the decision; usage guidance may be hard to find.
- **HMW:** how might we bring routine-aware, official guidance to the decision point without diagnosing or overpromising?
- **Why discovery over packaging/delivery/support:** all are plausible and unsized. Discovery is chosen because it aligns to the brand's aspiration, not because evidence shows it is largest.

## 4. Research plan
8–10 interviews: existing customers, online skincare buyers, considered-but-didn't-buy, beginners and experienced users. Screen for a purchase or serious consideration in the last 6 months. Guide (open recall first, confidence question last):
1. Tell me about your last skincare purchase. 2. How did you choose the product? 3. What did you search for before buying? 4. What was confusing? 5. What role did reviews and recommendations play? 6. Ever bought something that didn't meet expectations? 7. What did you do afterward? 8. How do you understand ingredients? 9. How do you decide what to combine? 10. What would make you more confident?

Probes: "Can you walk me through that?", "What happened next?", "What made you decide that?", "What did you expect?" Avoid suggesting answers. Note template: participant code, context, steps, verbatim quotes, confusion, workarounds, emotion. Synthesis: affinity-cluster observations, count participants per theme, rate frequency × severity, keep disconfirming evidence. **Results: primary research pending.**

## 5. Competitor analysis
Pending review of The Derma Co., Dot & Key and Deconstruct. Compare: positioning, discovery, product detail, ingredient education, personalisation, routine building, reviews and trust, support. Record only publicly observable features with URL and date; do not rank without evidence.

## 6. Customer journey
Awareness → Discovery → Evaluation → Product selection → Checkout → Delivery → First use → Repeat purchase. The site shows action, question, friction, emotion (hypothesis), opportunity and metric per stage. Uncertainty is hypothesised to peak at Evaluation and Product selection.

## 7. Provisional personas (unvalidated)
- **First-Timer:** wants a simple start; fears choosing wrong.
- **Active Layerer:** adds to an existing routine; unsure about combining.

## 8. Prioritisation (RICE, provisional assumptions)
Score = Reach × Impact × Confidence ÷ Effort. Inputs are illustrative placeholders; confidence is low until interviews and internal data exist. The MVP tests one idea to isolate its effect.

## 9. Proposed solution
**Fit Check at the product page** (proposed concept, not an existing feature): short, routine-aware, linking to official guidance, no diagnosis. Because Minimalist already has an assistant, the first experiment tests *placement and entry point*, not a new engine.

## 10. PRD summary
- **Goals:** raise decision confidence. **Non-goals:** diagnosis, treatment advice, guaranteed results, replacing the assistant.
- **User story:** "As a skincare customer, I want to understand which products are relevant to my needs so that I can make a more informed purchasing decision."
- **Functional:** collect goal, experience, routine (no health data); explain each suggestion; link to official page; show precautions and professional-consultation notice; allow skip and edit.
- **Non-functional:** accessibility (keyboard, screen reader, contrast), performance, consent-based storage.
- **Edge cases:** empty routine; conflicting actives → "check official guidance"; medical mentions → disclaimer.
- **Acceptance criteria:** every suggestion has a reason and official link; no outcome claims appear; flow completable by keyboard.
- **Dependencies/risks:** accurate official product data, content review, overlap with the existing assistant, implied medical advice.

## 11. Metrics (no baselines; targets are proposed experiment goals)
| Metric | Numerator / denominator | Window |
|---|---|---|
| Discovery completion | completed / started | session |
| Recommendation CTR | detail views / result views | session |
| Detail → add-to-cart | add-to-cart / detail views | session |
| Repeat purchase | repeat / first-time purchasers | 90 days (assumed) |
Guardrails: abandonment, complaints, returns, cancellations, support contacts, opt-outs.

## 12. Experiment (never run)
Control: current discovery. Treatment: Fit Check on product pages. Randomise by visitor; run full weekly cycles; size via power analysis; watch novelty and self-selection bias. Ship if primary improves and guardrails hold; iterate if mixed; reject if guardrails worsen.

## 13. Roadmap (estimates)
Validate (2–3 wks) → Prototype (1–2) → Usability test (1–2) → MVP build → Experiment → Evaluate.

## 14. Business impact (to investigate, not claimed)
Customers: less uncertainty. Product team: clearer evidence on drop-off. Business: possible effects on conversion and repeat purchase. No revenue claim is made.

## 15. Limitations
No internal data; reviews and Reddit not yet analysed; competitor matrix incomplete; the biggest problem may be elsewhere; the concept must never imply medical outcomes.

## Deploy
Upload the four files to a repo (for example `minimalist-product-case-study`), enable GitHub Pages from `main` / root, test every link and the prototype keyboard flow, then link from your portfolio. Print or Save as PDF from the browser for a PDF version.

---
[Back to portfolio](https://vanshtiwari07.github.io/vansh-product-portfolio/) · [GitHub](https://github.com/vanshtiwari07) · [LinkedIn](https://www.linkedin.com/in/vansh-tiwari-91879b314)
