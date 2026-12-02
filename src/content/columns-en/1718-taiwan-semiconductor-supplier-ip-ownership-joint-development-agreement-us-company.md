---
title: "Who Owns the IP in a Joint Development Agreement With a Taiwan Semiconductor Customer?"
seoTitle: "IP Ownership in Taiwan Semiconductor JDAs"
summary: "Under Taiwan law, paying for joint R&D does not automatically transfer intellectual property ownership to the funding customer. Without clear contract terms, rights default to the party that created the invention, software, or trade secret, leaving the paying party with only a limited right of use. Defining Background IP, Foreground IP, and filing authority before work begins prevents costly supply-chain disputes."
published: "2026-12-02"
lastmod: "2026-12-02"
date_display: "December 2, 2026"
read_time: "12 min read"
categories: ["Taiwan Legal Information"]
topic: "company"
tags: ["Taiwan IP Law", "Semiconductor JDA", "Joint Development", "Patent Ownership"]
featured_image: "/images/columns/cols-20261202-gem/1718.webp"
featured_image_alt: "A clean modern semiconductor engineering laboratory desk with a silicon wafer in a protective carrier, technical blueprints, and a closed leather notebook under bright overhead lighting."
featured_image_caption: "Fictional scene"
social_image: "/images/columns/cols-20261202-gem/1718.webp"
faq:
  - q: "If a Taiwan semiconductor customer pays NRE fees, do they automatically own the resulting patents?"
    a: "No. Under Article 7 of Taiwan's Patent Act, when one party funds another to conduct research and development, ownership belongs to the party specified in the contract. If the agreement is silent, the right to apply for a patent defaults to the inventor, utility model creator, or designer, not the paying customer. The funding party only receives a statutory right to exploit the creation. Relying on purchase orders or NRE invoices without an explicit IP assignment clause creates major ambiguity."
  - q: "Is 50/50 joint ownership of newly developed IP a safe compromise in a Taiwan JDA?"
    a: "Joint ownership often creates more operational friction than it solves. Under Article 12 of Taiwan's Patent Act, co-owners must act together to file a patent application, and disputes over prosecution strategy or foreign filing costs can stall protection. Depending on the asset type, licensing or assigning a co-owned right to third parties may also require the other co-owner's consent. Splitting ownership by technical domain—combined with cross-licenses—is usually more workable."
  - q: "What happens if our engineers use pre-existing software or process recipes during a joint project?"
    a: "Pre-existing tools, libraries, and process parameters are typically treated as Background IP, which should remain the sole property of the party that brought them into the project. However, if a contract lacks a clear Background IP schedule, a customer may argue that modifications made during the project are newly created Foreground IP subject to assignment. Documenting all pre-existing assets in an exhibit before kickoff is essential to avoid accidental transfers."
audience: ["en"]
author: "legal-ai-assistant"
---

# Who Owns the IP in a Joint Development Agreement With a Taiwan Semiconductor Customer?

Suppose a foreign wafer-inspection equipment maker signs a joint development agreement (JDA) with a major Taiwanese foundry to adapt its optical metrology tool for a next-generation process node. Six months into the project, engineers from both sides co-develop a new calibration algorithm and a modified chamber coating, and the foundry's procurement team assumes it owns both because it paid non-recurring engineering (NRE) fees. Under Taiwan law, paying for R&D does not automatically transfer intellectual property ownership. Unless the contract explicitly assigns the rights, statutory default rules generally leave ownership with the creating party while giving the funding party only a right to use the result.

## How Taiwan Law Assigns IP Ownership by Default

When a JDA governed by Taiwan law is silent, vague, or unsigned before engineering work starts, statutory defaults step in. Taiwan does not have a single unified statute for joint development; instead, ownership depends on whether the technical output qualifies as a patentable invention, a copyrighted work (such as source code or technical manuals), or a trade secret (such as process recipes and yield data).

For patentable inventions, utility models, and designs, Article 7 of the Taiwan Patent Act sets the baseline for commissioned R&D. Where one party provides funding to commission another party to conduct research and development, the right to apply for a patent and the resulting patent right belong to whichever party the contract designates. If the contract says nothing, those rights belong to the inventor, utility model creator, or designer, and the funding party is left with a statutory right to exploit the creation. Where engineers from both the supplier and the Taiwanese customer genuinely co-invent a solution and the right to apply for a patent is co-owned, Article 12 of the Patent Act requires both parties to file the application jointly.

Software, firmware, and engineering documentation follow a parallel rule under Article 12 of the Taiwan Copyright Act. When a party commissions another to create a work, the commissioned party is the author unless the contract specifies that the commissioning party is the author. Where economic rights are not expressly assigned, they default to the commissioned party, while the commissioning party receives a statutory right to exploit the work. In semiconductor projects where control software and GUI modules are co-written, failing to specify who holds economic rights can prevent a supplier from reusing its own code base for other customers.

Trade secrets—often the most commercially sensitive output in semiconductor manufacturing—are governed by the Taiwan Trade Secrets Act. Under Article 2 of the Trade Secrets Act, information qualifies as a trade secret only if it is not generally known to persons involved in that type of information, has actual or potential economic value due to its secrecy, and is subject to reasonable confidentiality measures. Under Article 4 of the same Act, when one party funds another to research or develop a trade secret, ownership follows the contract. If there is no agreement, the trade secret belongs to the commissioned party, while the funding party may use it within the scope of its business.

Because these three statutes point in the same general direction—favoring the creator in the absence of a clear written assignment—relying on standard purchase orders or informal email chains rarely gives either side what it expects. A Taiwanese customer may assume NRE payments buy exclusivity, while a foreign supplier may assume its engineers' work stays proprietary even when a broad standard-form vendor agreement quietly assigns all deliverables to the buyer.

## Background IP, Foreground IP, and Jointly Developed IP

In practice, sophisticated semiconductor JDAs override statutory defaults by dividing all intellectual property into three distinct buckets: Background IP, Foreground IP, and Jointly Developed IP. Getting the definitions right matters more than almost any other clause in the agreement.

Background IP covers everything a party owned or controlled before the JDA's effective date, as well as IP developed independently outside the project. For an equipment or materials supplier, this includes core hardware architectures, baseline chemical formulations, proprietary simulation models, and existing firmware libraries. A well-drafted JDA states unequivocally that each party retains sole ownership of its Background IP. The other party receives only a limited, non-exclusive, non-transferable license to use that Background IP strictly to the extent necessary to perform the JDA or, if negotiated, to operate the resulting equipment or process.

Foreground IP refers to new inventions, designs, software, and know-how conceived or reduced to practice during the project. Semiconductor customers frequently push for a blanket rule stating that the customer owns all Foreground IP, especially when the customer funds the work or provides test wafers and fab access. Foreign suppliers should scrutinize this demand carefully. If a supplier agrees to assign all Foreground IP, it may inadvertently hand over improvements to its own core platform, effectively blocking itself from selling upgraded tools to competing fabs in Korea, Japan, the United States, or Europe.

A more balanced commercial structure allocates Foreground IP by technical domain rather than by who wrote the check:

* Supplier-domain improvements: Enhancements to the supplier's core equipment, materials, or general-purpose software belong to the supplier, with a license (or a time-limited exclusivity window) granted to the Taiwanese customer.
* Customer-domain improvements: Innovations specific to the customer's proprietary chip architecture, lithography masks, or internal fab integration belong to the customer.
* Jointly Developed IP: Truly inseparable inventions created jointly by engineers from both companies are designated as joint IP, with explicit rules on filing, maintenance, enforcement, and licensing.

Drafting this split requires technical precision. Lawyers and lead engineers should sit together to define the boundary between a "platform improvement" and a "customer-specific process recipe" before signing.

## Filing Procedures, Co-Ownership Rules, and Key Timelines

Even when both parties agree on who owns what, procedural missteps during patent filing or technology transfer can undermine those rights in Taiwan.

Under Article 12 of the Taiwan Patent Act, when the right to apply for a patent is co-owned, the application must be filed jointly by all co-owners. One co-owner cannot unilaterally file a Taiwan patent application in its own name without the other's participation. If a dispute erupts while a product launch is approaching, a reluctant partner can hold up filing—potentially causing both sides to miss critical novelty deadlines or lose priority to a third-party competitor.

When a JDA contemplates joint inventions, the contract must designate a "lead filing party" and establish a clear workflow with concrete timelines. Typically, the lead party drafts the specification and circulates it to the other party for review within a set window (for example, 30 to 60 days) before filing. The contract should also address what happens if one co-owner declines to fund foreign counterpart filings in jurisdictions such as the United States, Europe, Japan, or Korea. A common mechanism allows the interested party to file at its own expense in exchange for an assignment of the declining party's rights in that jurisdiction, sometimes retaining a non-exclusive internal license for the declining party.

Timing is equally critical for patentability and export compliance. Public disclosures—including trade show demonstrations, academic papers, or unguarded sales pitches—can destroy novelty before a patent application is filed. Although Taiwan's Patent Act provides a grace period under specific statutory conditions, relying on a grace period is risky because other major semiconductor jurisdictions apply stricter rules. Furthermore, if the JDA involves advanced semiconductor manufacturing technology, both parties should verify whether Taiwan's national security or export control regulations restrict the cross-border transfer of certain core technologies. Because regulatory lists and enforcement standards evolve, confirming the current scope of any applicable technology-control rules before transferring technical data out of Taiwan is essential.

## Evidence and Documentation That Decide Ownership Disputes

When a JDA relationship sours—often after a tool fails qualification or a customer switches to a lower-cost local vendor—ownership disputes are rarely decided by memories of engineering meetings. They are decided by contemporaneous records.

If a foreign supplier claims that a disputed calibration method was pre-existing Background IP, a Taiwanese court or arbitral tribunal will look for dated, verifiable proof that the technology existed before the JDA began. Similarly, if a customer claims its engineers co-invented a hardware modification, inventorship will turn on who contributed to the conception of the claimed features, not merely who suggested a general performance target or ran routine test wafers.

Maintaining disciplined documentation throughout the project protects both sides:

* Background IP Schedule: Attach a detailed, dated exhibit to the JDA listing pre-existing patents, patent applications, software repositories, and technical specifications (described at a high enough level to identify them without disclosing unnecessary trade secrets). Update the schedule by written addendum if additional pre-existing assets are introduced mid-project.
* Version-Controlled Engineering Records: Keep time-stamped lab notebooks, CAD revision histories, and Git commit logs that clearly distinguish internal R&D branches from joint project branches.
* Joint Steering Committee (JSC) Minutes: Document technical milestones, design reviews, and which party proposed specific solutions. Having both project managers sign off on periodic invention disclosure logs prevents retroactive inventorship claims.
* Access and Secrecy Controls: Under Article 2 of the Trade Secrets Act, a trade secret loses legal protection if the owner fails to take reasonable measures to keep it confidential. Restrict access to sensitive recipes on a need-to-know basis, mark shared documents clearly as confidential, and log all file transfers during on-site fab visits.

Without these records, even a well-drafted contract can fail in enforcement. A clause stating that "each party retains its Background IP" is only as strong as the evidence proving what that Background IP actually contained on day one.

## Common Misconceptions and Commercial Traps in Semiconductor JDAs

Foreign suppliers entering the Taiwan semiconductor ecosystem often encounter standard-form agreements drafted heavily in favor of large domestic buyers. Several recurring misconceptions lead companies to sign away far more than they intended.

Misconception 1: "An NDA is enough to start joint testing."
Many engineering teams start sharing prototypes, test data, and process tweaks under a mutual non-disclosure agreement (NDA) while procurement negotiates the formal JDA. An NDA only restricts disclosure and unauthorized use; it does not allocate ownership of new inventions or improvements created during testing. If a breakthrough happens during the NDA phase, the parties are thrown back onto statutory defaults and conflicting expectations. Never begin substantive joint R&D without at least a short-form interim IP agreement.

Misconception 2: "Joint ownership is the fairest and simplest compromise."
When negotiations stall over Foreground IP, business teams often suggest splitting ownership 50/50 to close the deal. In practice, joint ownership is a frequent source of downstream friction. Under Taiwan law, co-owned rights to apply for a patent require joint filing under Article 12 of the Patent Act, and co-owners may face restrictions when licensing or assigning their share to third parties without the other co-owner's consent. Worse, if the JDA does not specify whether co-owners have a duty to account for profits from independent commercialization, a supplier could face unexpected royalty demands when selling its own next-generation tool. Sole ownership with tailored cross-licenses is almost always cleaner.

Misconception 3: "Feedback clauses are harmless boilerplate."
Large semiconductor customers frequently include a "Feedback" clause stating that any suggestions, comments, or improvement ideas provided by the customer—or conversely, by the supplier—may be freely used by the receiving party without restriction or compensation. In a hardware or materials JDA, a broad feedback clause can quietly swallow the core IP allocation, allowing one party to absorb the other's engineering insights outside the Foreground IP framework. Feedback clauses should be narrowly drafted or deleted entirely from JDAs.

Misconception 4: "Foreign governing law overrides Taiwan's statutory rules."
Foreign suppliers often insist on New York, California, or Delaware law in their JDA. While choice-of-law clauses generally govern contractual interpretation, they do not override mandatory territorial IP rules. If a patent is filed in Taiwan, Taiwan's Patent Act governs formal filing requirements, co-ownership procedures, and validity. Likewise, if a trade secret misappropriation occurs inside a Taiwanese fab, Taiwanese criminal and civil procedures under the Trade Secrets Act will be central to obtaining rapid injunctive relief and preserving evidence.

## How Legal Counsel in Taiwan Can Help

Navigating a joint development agreement with a Taiwanese semiconductor customer requires aligning commercial leverage with Taiwan's statutory IP framework before engineering teams exchange data. Working with local counsel early helps prevent structural traps that are difficult to unwind once a project is underway.

A Taiwan-qualified attorney can assist with several concrete tasks:

* Drafting and negotiating JDA IP clauses: Structuring Background IP schedules, domain-based Foreground IP splits, cross-licenses, and clean exit provisions that comply with Taiwan's Patent Act, Copyright Act, and Trade Secrets Act.
* Establishing trade secret and evidence protocols: Designing practical documentation, access-control, and fab-visit procedures so that proprietary know-how meets the "reasonable confidentiality measures" standard under Article 2 of the Trade Secrets Act.
* Managing Taiwan IP filings and disputes: Coordinating joint patent applications, recording assignments, and representing your company in negotiation, mediation, or litigation in Taiwan if an ownership or misappropriation dispute arises.

English-speaking lawyers in Taipei are available for consultation. To discuss a semiconductor joint development agreement or IP ownership issue in Taiwan, you may contact 昊鼎國際法律事務所 at wei@hoveringlaw.com.tw. Office address: 台北市大同區承德路一段35號7樓之2.

## References

* Taiwan Patent Act, Article 7 (專利法 第7條)
* Taiwan Patent Act, Article 12 (專利法 第12條)
* Taiwan Copyright Act, Article 12 (著作權法 第12條)
* Taiwan Trade Secrets Act, Article 2 (營業秘密法 第2條)
* Taiwan Trade Secrets Act, Article 4 (營業秘密法 第4條)

This article provides general information only and does not constitute legal advice; individual cases depend on their specific facts and contractual terms.
