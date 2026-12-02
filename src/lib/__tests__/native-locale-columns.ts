import { AIR_COLUMN_FILES_20261011, AIR_COLUMN_PUBLICATION_DATE } from './air-column-files';
import { NEXT_TOPIC_COLUMN_FILES_20261010 } from './next-topic-column-files';
import { GAP_COLUMN_FILES_20261010 } from './gap-column-files';
import { SINGAPORE_COLUMN_FILES_20261010 } from './singapore-column-files';
import { AI_SEMICONDUCTOR_COLUMN_FILES_20261009 } from './ai-semiconductor-column-files';
import { TAX_ACCOUNTING_COLUMN_FILES, taxAccountingFilesPublishedOn } from './tax-accounting-column-files';
import { CRIMINAL_COLUMN_FILES_20261008 } from './criminal-coverage-column-files';

/**
 * Columns written natively for one audience (2026-09-29): English-, Japanese-
 * and Vietnamese-only articles that have no Korean source and no translations.
 * Corpus tests that assume "every locale mirrors the Korean set" exclude these
 * files; `native-locale-columns-20260929.test.ts` pins them instead.
 */
export const NATIVE_LOCALE_COLUMN_FILES = {
  en: [
    '032-taiwan-exit-ban-foreigners.md',
    '033-taiwan-police-questioning-foreigner-rights.md',
    '034-foreign-professional-dismissed-taiwan.md',
  ],
  ja: [
    '035-taiwan-unpaid-invoice-debt-collection.md',
    '036-taiwan-subsidiary-responsible-person-liability.md',
    '037-taiwan-subsidiary-employee-dismissal.md',
  ],
  vi: [
    '038-taiwan-bank-account-lending-fraud-money-laundering.md',
    '039-taiwan-migrant-worker-occupational-injury-compensation.md',
    '040-vietnamese-spouse-taiwan-residence-after-divorce-domestic-violence.md',
  ],
} as const;

export type NativeColumnLocale = keyof typeof NATIVE_LOCALE_COLUMN_FILES;

function slugOf(file: string): string {
  return file.replace(/\.md$/, '').replace(/^\d{3,4}-/, '');
}

/** Filename order by column number, so 4-digit numbers (1000+) sort after 3-digit ones. */
function byFileNumber(a: string, b: string): number {
  const na = Number(a.match(/^\d+/)?.[0] ?? Number.NaN);
  const nb = Number(b.match(/^\d+/)?.[0] ?? Number.NaN);
  if (Number.isFinite(na) && Number.isFinite(nb) && na !== nb) return na - nb;
  return a < b ? -1 : a > b ? 1 : 0;
}

export const NATIVE_LOCALE_COLUMN_SLUGS: ReadonlySet<string> = new Set(
  Object.values(NATIVE_LOCALE_COLUMN_FILES).flat().map(slugOf),
);

export function isNativeLocaleColumnFile(file: string): boolean {
  return NATIVE_LOCALE_COLUMN_SLUGS.has(slugOf(file));
}

export function isNativeLocaleColumnSlug(slug: string): boolean {
  return NATIVE_LOCALE_COLUMN_SLUGS.has(slug);
}

/**
 * Expertise columns 041–048 (2026-09-30). Unlike 024–031 they are locale
 * specific: each file exists only in the locales it was written for, so
 * "one file per Korean file" no longer holds for every locale. Files with no
 * Korean twin are native to their locale; Korean files missing from a locale
 * are derived below so the mirror checks stay exact instead of being loosened.
 */
export const EXPERTISE_COLUMN_FILES_20260930 = {
  ko: [
    '043-korea-crypto-tax-2027-taiwan-residents.md',
    '046-taiwan-marital-property-regime-international-couples.md',
    '048-taiwan-stocks-direct-investment-tax.md',
  ],
  en: [
    '041-taiwan-crypto-exchange-vasp-dispute.md',
    '047-foreigner-buy-sell-taiwan-real-estate-tax.md',
    '048-taiwan-stocks-direct-investment-tax.md',
  ],
  ja: [
    '047-foreigner-buy-sell-taiwan-real-estate-tax.md',
    '048-taiwan-stocks-direct-investment-tax.md',
  ],
  'zh-hant': [
    '041-taiwan-crypto-exchange-vasp-dispute.md',
    '042-taiwan-investment-scam-recovery.md',
    '044-taiwan-payment-order-provisional-attachment.md',
    '045-taiwan-overseas-income-us-stocks-crypto-amt.md',
    '046-taiwan-marital-property-regime-international-couples.md',
    '047-foreigner-buy-sell-taiwan-real-estate-tax.md',
  ],
} as const;

export type ExpertiseColumnLocale = keyof typeof EXPERTISE_COLUMN_FILES_20260930;

/**
 * Traffic police-records column (2026-09-30; numbered 049 in its lane, 050 on
 * release). Same publication day as 041–048 and present in all four core
 * locales with a Korean twin, so the same-day ordering/count helpers below
 * include it alongside the expertise batch.
 */
export const TRAFFIC_COLUMN_FILES_20260930 = {
  ko: ['050-taiwan-accident-police-records.md'],
  en: ['050-taiwan-accident-police-records.md'],
  ja: ['050-taiwan-accident-police-records.md'],
  'zh-hant': ['050-taiwan-accident-police-records.md'],
} as const;

/**
 * Korean-first traffic column 051 (2026-10-01; traffic column routine ko → zh-Hant → en).
 * Available in Korean, Traditional Chinese and English. It is newer than the 2026-09-30 batch and so
 * leads those archives; the helpers below fold it in with that batch because every
 * assertion built on them is about "files not mirrored in every locale that lead the
 * newest-first archive". Add its other locales here when their files ship.
 */
export const TRAFFIC_COLUMN_FILES_20261001 = {
  ko: ['051-taiwan-left-turn-vs-straight-motorcycle.md'],
  'zh-hant': ['051-taiwan-left-turn-vs-straight-motorcycle.md'],
  en: ['051-taiwan-left-turn-vs-straight-motorcycle.md'],
} as const;

/**
 * Expertise columns 052–059 (2026-10-01 weekday routine). Locale-specific like 041–048.
 */
export const EXPERTISE_COLUMN_FILES_20261001 = {
  ko: [
    '052-taiwan-commercial-court-jurisdiction-threshold.md',
    '053-taiwan-franchise-foreign-brand-entry.md',
    '055-taiwan-company-dissolution-liquidation.md',
    '056-taiwan-medical-malpractice-foreign-patient.md',
    '058-taiwan-online-consumer-dispute-foreigners.md',
    '059-taiwan-criminal-accessory-civil-suit-fraud.md',
  ],
  en: [
    '052-taiwan-commercial-court-jurisdiction-threshold.md',
    '053-taiwan-franchise-foreign-brand-entry.md',
    '054-taiwan-foreign-employer-labor-dispute-strike.md',
    '055-taiwan-company-dissolution-liquidation.md',
    '056-taiwan-medical-malpractice-foreign-patient.md',
    '057-taiwan-cfc-overseas-subsidiary-tax.md',
    '058-taiwan-online-consumer-dispute-foreigners.md',
    '059-taiwan-criminal-accessory-civil-suit-fraud.md',
  ],
  ja: [
    '054-taiwan-foreign-employer-labor-dispute-strike.md',
    '055-taiwan-company-dissolution-liquidation.md',
    '058-taiwan-online-consumer-dispute-foreigners.md',
  ],
  'zh-hant': [
    '052-taiwan-commercial-court-jurisdiction-threshold.md',
    '053-taiwan-franchise-foreign-brand-entry.md',
    '054-taiwan-foreign-employer-labor-dispute-strike.md',
    '055-taiwan-company-dissolution-liquidation.md',
    '056-taiwan-medical-malpractice-foreign-patient.md',
    '057-taiwan-cfc-overseas-subsidiary-tax.md',
    '059-taiwan-criminal-accessory-civil-suit-fraud.md',
  ],
} as const;

/**
 * Domestic-interest columns 060–062 (2026-10-01), written natively for Taiwanese readers
 * (zh-hant only, no Korean twin): inheritance renunciation, public insult / defamation
 * complaints, unpaid overtime pay. Same day as 052–059, so they join the same-day helpers.
 */

/**
 * Expertise columns 063–069 (2026-10-02 weekday routine). Locale-specific like 052–059.
 * KO+EN+ZH-Hant for all seven; JA for 066 FX remittance and 067 company responsible person.
 */
export const EXPERTISE_COLUMN_FILES_20261002 = {
  ko: [
    '063-taiwan-gift-tax-foreigners.md',
    '064-taiwan-warning-account-foreigners.md',
    '065-taiwan-rental-deposit-foreign-tenant.md',
    '066-taiwan-fx-remittance-declaration.md',
    '067-taiwan-company-responsible-person-liability.md',
    '068-taiwan-child-support-enforcement-cross-border.md',
    '069-taiwan-labor-mediation-foreign-employee.md',
  ],
  en: [
    '063-taiwan-gift-tax-foreigners.md',
    '064-taiwan-warning-account-foreigners.md',
    '065-taiwan-rental-deposit-foreign-tenant.md',
    '066-taiwan-fx-remittance-declaration.md',
    '067-taiwan-company-responsible-person-liability.md',
    '068-taiwan-child-support-enforcement-cross-border.md',
    '069-taiwan-labor-mediation-foreign-employee.md',
  ],
  ja: [
    '066-taiwan-fx-remittance-declaration.md',
    '067-taiwan-company-responsible-person-liability.md',
  ],
  'zh-hant': [
    '063-taiwan-gift-tax-foreigners.md',
    '064-taiwan-warning-account-foreigners.md',
    '065-taiwan-rental-deposit-foreign-tenant.md',
    '066-taiwan-fx-remittance-declaration.md',
    '067-taiwan-company-responsible-person-liability.md',
    '068-taiwan-child-support-enforcement-cross-border.md',
    '069-taiwan-labor-mediation-foreign-employee.md',
  ],
} as const;

export const DOMESTIC_ZH_COLUMN_FILES_20261001 = {
  'zh-hant': [
    '060-taiwan-inheritance-renunciation-debt.md',
    '061-taiwan-defamation-public-insult-complaint.md',
    '062-taiwan-unpaid-overtime-pay.md',
  ],
} as const;

/** Independently authored audience columns, including a domestic Taiwan addition. */
export const COUNTRY_COLUMN_FILES_20261002 = {
  'zh-hant': [
    '072-taiwan-lane-change-side-rear-collision-liability.md',
    '073-taiwan-right-turn-car-straight-motorcycle-evidence.md',
    '074-taiwan-flashing-red-yellow-intersection-liability.md',
    '075-taiwan-car-door-opening-motorcycle-liability.md',
    '076-taiwan-roadside-starting-parking-exit-liability.md',
    '077-taiwan-chain-rear-end-first-impact-evidence.md',
    '078-taiwan-bus-sudden-braking-passenger-carrier-liability.md',
    '079-taiwan-accident-stop-dialogue-hit-and-run-evidence.md',
    '080-taiwan-borrowed-car-owner-driver-key-custody-liability.md',
    '081-taiwan-car-repair-cost-estimate-parts-depreciation.md',
    '082-taiwan-mediation-delayed-injury-rescission.md',
    '083-taiwan-accident-assessment-secondary-cause-compensation-ratio.md',
    '084-taiwan-car-accident-work-loss-rest-note.md',
  ],
  vi: ['070-taiwan-employer-broker-passport-arc-return.md'],
  ja: ['071-taiwan-entry-japan-heated-tobacco-vapes-duty-free.md'],
} as const;

/** Native audience, traffic and family-law columns published 2026-10-03 (085–108). */
export const COUNTRY_COLUMN_FILES_20261003 = {
  'ko': [
    '091-taiwan-distributor-trademark-registration-korean-brand.md',
    '094-korea-divorce-recognition-taiwan-household-registration.md', // family lane b01
    '110-korean-supplier-tsmc-vendor-qualification-contract.md', // semiconductor lane b01
    '116-taiwan-trade-secrets-act-criminal-civil-korean-companies.md', // semiconductor lane b04
    '134-taiwan-national-security-act-core-key-technology-korean-engineers.md', // reviewed fraud/semiconductor release
    '143-taiwan-unpaid-invoice-fraud-or-contract.md', // reviewed fraud/semiconductor release
    '144-taiwan-protection-order-domestic-violence-korean-spouse.md', // family lane b05
    '160-lost-korean-passport-taiwan-return-travel-documents.md', // reviewed editorial batch002
    '167-taiwan-secondhand-seller-payment-verification-scam-korean.md', // reviewed editorial batch003
  ],
  'en': [
    '092-taiwan-bank-inheritance-us-power-of-attorney.md',
    '095-us-parent-child-taken-to-taiwan-custody.md', // family lane b01
    '108-us-divorce-decree-recognition-taiwan.md', // family lane b02+b03 ship
    '112-micron-taiwan-trade-secret-cases-lessons-for-us-companies.md', // semiconductor lane b01
    '118-tsmc-arizona-chips-act-taiwan-outbound-approval.md', // semiconductor lane b04
    '136-taiwan-export-controls-shtc-entity-list-us-ear-compliance.md', // reviewed fraud/semiconductor release
    '142-taiwan-supplier-bank-account-change-bec.md', // reviewed fraud/semiconductor release
    '159-immigration-officer-impersonation-arc-taiwan.md', // reviewed editorial batch002
    '166-parcel-pickup-job-scam-bank-cards-taiwan.md', // reviewed editorial batch003
  ],
  'ja': [
    '096-taiwan-protection-order-japanese-spouse.md', // family lane b01
    '111-tsmc-kumamoto-jasm-taiwan-outbound-investment-rules.md', // semiconductor lane b01
    '115-japan-kyogi-rikon-recognition-taiwan.md', // family lane b04
    '117-japanese-materials-supplier-taiwan-nda-trade-secrets.md', // semiconductor lane b04
    '135-japanese-equipment-maker-engineers-taiwan-work-permit.md', // reviewed fraud/semiconductor release
    '141-taiwan-rental-deposit-before-viewing-fraud.md', // reviewed fraud/semiconductor release
    '158-taiwan-hotel-booking-extra-payment-phishing.md', // reviewed editorial batch002
    '165-taiwan-issued-card-unauthorized-charge-dispute-japanese.md', // reviewed editorial batch003
  ],
  'zh-hant': [
    '085-taiwan-accident-family-care-necessity-period.md',
    '086-taiwan-car-repair-rental-cost-repair-period-evidence.md',
    '087-taiwan-retaliatory-driving-rear-ended-intentional-injury.md',
    '088-taiwan-racing-no-contact-joint-tort-liability.md',
    '089-taiwan-truck-blocking-multiple-dashcam-evidence.md',
    '090-green-light-red-light-pedestrian-third-person.md',
    '093-taiwan-gas-station-tanker-reversing-beeper-liability.md',
    '097-taiwan-parking-wheelstop-latch-service-safety-causation.md',
    '098-taiwan-motorway-blocking-no-collision-public-danger.md',
    '100-taiwan-lowered-height-gantry-state-compensation-driver-fault.md',
    '101-taiwan-flying-object-truck-origin-dashcam-evidence.md',
    '102-taiwan-motorcycle-passenger-compulsory-insurance-unlicensed-recourse.md',
    '103-taiwan-uninsured-settlement-excludes-compulsory-insurance-fund-deduction.md',
    '104-judicial-divorce-grounds-civil-code-1052.md', // family lane b02
    '105-child-support-calculation-taiwan-court.md', // family lane b02
    '106-remaining-property-distribution-calculation.md', // family lane b03
    '107-child-custody-best-interests-social-worker-report.md', // family lane b03
    '113-domestic-violence-protection-order-application-evidence.md', // family lane b04
    '114-divorce-agreement-terms-before-signing.md', // family lane b04
    '119-taiwan-semiconductor-employees-overseas-assignment-labor-law.md', // semiconductor lane b04
    '120-taiwan-ambulance-red-light-emergency-priority-negligence.md',
    '121-taiwan-bus-stop-illegal-parking-no-contact-criminal-causation.md',
    '133-taiwan-semiconductor-overseas-fab-core-key-technology-review.md', // reviewed fraud/semiconductor release
    '137-taiwan-engineer-job-change-trade-secret-national-security-judgments.md', // reviewed fraud/semiconductor release
    '138-cash-investment-courier-receipt-fraud-taiwan.md', // reviewed fraud/semiconductor release
    '139-land-registration-alert-property-fraud-taiwan.md', // reviewed fraud/semiconductor release
    '140-fake-lawyer-scam-recovery-fee-taiwan.md', // reviewed fraud/semiconductor release
    '154-family-voice-impersonation-transfer-taiwan.md', // reviewed editorial batch002
    '155-secondhand-concert-ticket-screenshot-taiwan.md', // reviewed editorial batch002
    '156-presale-home-payee-developer-agent-taiwan.md', // reviewed editorial batch002
    '157-unordered-cash-on-delivery-parcel-taiwan.md', // reviewed editorial batch002
    '161-job-scam-payroll-account-atm-card-taiwan.md', // reviewed editorial batch003
    '162-fake-customer-service-cancel-installment-atm-taiwan.md', // reviewed editorial batch003
    '163-gym-closure-prepaid-installments-taiwan.md', // reviewed editorial batch003
    '164-promissory-note-enforcement-undisbursed-loan-taiwan.md', // reviewed editorial batch003
  ],
} as const;

/** Road-rage judgment series (2026-10-03), published in all four locales with a reviewed looping dashcam-style AI clip. */
export const ROAD_RAGE_COLUMN_FILES_20261003 = {
  ko: ['099-taiwan-road-rage-freeway-cut-in-sentence-reduced.md', '109-taiwan-road-rage-baseball-bat-fracture-damages.md', '122-taiwan-road-rage-reversing-into-tailgater-no-self-defense.md'],
  en: ['099-taiwan-road-rage-freeway-cut-in-sentence-reduced.md', '109-taiwan-road-rage-baseball-bat-fracture-damages.md', '122-taiwan-road-rage-reversing-into-tailgater-no-self-defense.md'],
  ja: ['099-taiwan-road-rage-freeway-cut-in-sentence-reduced.md', '109-taiwan-road-rage-baseball-bat-fracture-damages.md', '122-taiwan-road-rage-reversing-into-tailgater-no-self-defense.md'],
  'zh-hant': ['099-taiwan-road-rage-freeway-cut-in-sentence-reduced.md', '109-taiwan-road-rage-baseball-bat-fracture-damages.md', '122-taiwan-road-rage-reversing-into-tailgater-no-self-defense.md'],
} as const;

/** Native semiconductor, traffic and reviewed Taiwan-first editorial columns published 2026-10-04. */
export const COUNTRY_COLUMN_FILES_20261004 = {
  ko: [
    '168-taiwan-gold-card-semiconductor-talent-korean-engineers.md',
    '180-taiwan-unpaid-invoice-settlement-release-korean.md', // reviewed editorial batch004
    '187-taiwan-trademark-nonuse-three-years-korean-brand.md', // reviewed editorial batch005
    '188-taiwan-road-rage-started-did-not-matter-driver-blocked.md', // road-rage series (all four locales)
    '191-taiwan-road-rage-driver-stopped-route-66s-fast-lane.md', // road-rage series (all four locales)
    '192-taiwan-export-control-entity-list-korean-traders.md', // semiconductor lane b08
    '194-taiwan-road-rage-freeway-chase-own-dashcam-too.md', // road-rage series (all four locales)
    '197-taiwan-remaining-property-claim-asset-tracing.md', // family lane b08
    '201-taiwan-road-rage-52-seconds-subtracted-case.md', // road-rage series (all four locales)
    '204-taiwan-road-rage-two-second-stop-taipei-not-enough.md', // road-rage series (all four locales)
    '207-taiwan-semiconductor-shift-work-labor-law-korean-subsidiary.md', // semiconductor lane b09
    '211-taiwan-science-park-fab-supplier-permits-water-power.md', // semiconductor lane b10
  ],
  en: [
    '170-taiwan-trade-secrets-act-civil-remedies-injunctions-us-tech.md',
    '179-taiwan-landlord-entry-rental-home-repairs.md', // reviewed editorial batch004
    '186-taiwan-personal-data-access-copy-request.md', // reviewed editorial batch005
    '188-taiwan-road-rage-started-did-not-matter-driver-blocked.md', // road-rage series (all four locales)
    '191-taiwan-road-rage-driver-stopped-route-66s-fast-lane.md', // road-rage series (all four locales)
    '194-taiwan-road-rage-freeway-chase-own-dashcam-too.md', // road-rage series (all four locales)
    '200-taiwan-protection-order-foreign-resident.md', // family lane b09
    '201-taiwan-road-rage-52-seconds-subtracted-case.md', // road-rage series (all four locales)
    '204-taiwan-road-rage-two-second-stop-taipei-not-enough.md', // road-rage series (all four locales)
    '209-us-taiwan-double-taxation-semiconductor-expansion.md', // semiconductor lane b09
  ],
  ja: [
    '202-taiwan-post-employment-non-compete-compensation-japanese.md', // reviewed daily Japan/Vietnam pair
    '169-taiwan-semiconductor-labor-union-collective-bargaining-japanese-subsidiary.md',
    '178-taiwan-hotel-luggage-loss-custody-japanese.md', // reviewed editorial batch004
    '185-taiwan-hotel-typhoon-cancellation-refund-japanese.md', // reviewed editorial batch005
    '188-taiwan-road-rage-started-did-not-matter-driver-blocked.md', // road-rage series (all four locales)
    '191-taiwan-road-rage-driver-stopped-route-66s-fast-lane.md', // road-rage series (all four locales)
    '193-taiwan-science-park-entry-japanese-semiconductor-companies.md', // semiconductor lane b08
    '194-taiwan-road-rage-freeway-chase-own-dashcam-too.md', // road-rage series (all four locales)
    '201-taiwan-road-rage-52-seconds-subtracted-case.md', // road-rage series (all four locales)
    '204-taiwan-road-rage-two-second-stop-taipei-not-enough.md', // road-rage series (all four locales)
    '208-taiwan-ip-commercial-court-semiconductor-patent-judgments.md', // semiconductor lane b09
    '212-japan-taiwan-tax-agreement-semiconductor-expatriates.md', // semiconductor lane b10
  ],
  'zh-hant': [
    '171-taiwan-ic-design-cross-border-patent-licensing-disputes.md',
    '172-taiwan-video-timing-sidewalk-bicycle-alley-scooter-evidence.md',
    '173-taiwan-manhole-pothole-road-authority-utility-internal-recourse.md',
    '174-home-leak-defect-notice-repair-evidence-taiwan.md', // reviewed editorial batch004
    '175-contractor-employee-status-control-work-taiwan.md', // reviewed editorial batch004
    '176-private-loan-joint-guarantor-first-demand-taiwan.md', // reviewed editorial batch004
    '177-parent-home-gift-care-obligation-evidence-taiwan.md', // reviewed editorial batch004
    '181-annual-leave-dates-employer-scheduling-taiwan.md', // reviewed editorial batch005
    '182-rental-electricity-average-price-bill-taiwan.md', // reviewed editorial batch005
    '183-limited-company-shareholder-books-inspection-taiwan.md', // reviewed editorial batch005
    '184-handwritten-will-typed-print-signature-taiwan.md', // reviewed editorial batch005
    '188-taiwan-road-rage-started-did-not-matter-driver-blocked.md', // road-rage series (all four locales)
    '189-taiwan-repaired-car-diminished-value-appraisal-evidence.md',
    '190-taiwan-pursuit-fatal-self-crash-vacated-judgment.md',
    '191-taiwan-road-rage-driver-stopped-route-66s-fast-lane.md', // road-rage series (all four locales)
    '194-taiwan-road-rage-freeway-chase-own-dashcam-too.md', // road-rage series (all four locales)
    '195-reserved-share-will-inheritance-dispute.md', // family lane b08
    '196-separation-cohabitation-duty-taiwan.md', // family lane b08
    '198-alimony-after-divorce-civil-code-1057.md', // family lane b09
    '199-child-surname-change-after-divorce.md', // family lane b09
    '201-taiwan-road-rage-52-seconds-subtracted-case.md', // road-rage series (all four locales)
    '204-taiwan-road-rage-two-second-stop-taipei-not-enough.md', // road-rage series (all four locales)
    '205-taiwan-detached-tire-delayed-treatment-criminal-injury-causation.md',
    '206-taiwan-freeway-warning-triangle-time-ability-evidence.md',
    '210-taiwan-semiconductor-foreign-talent-recruitment-law.md', // semiconductor lane b09
    '214-taiwan-semiconductor-export-control-entity-list-2025.md', // semiconductor lane b10
  ],
  vi: [
    '203-taiwan-change-employer-broker-jobbuying-fees.md', // reviewed daily Japan/Vietnam pair
  ],
} as const;

/** Native audience columns published 2026-10-05. */
export const COUNTRY_COLUMN_FILES_20261005 = {
  en: [
    '213-taiwan-marital-property-division-us-assets.md', // family lane b27
    '221-us-equipment-vendor-field-engineers-taiwan-labor-law.md', // semiconductor lane b15
    '228-taiwan-zero-recruitment-fee-forced-labor-rules-us-chip-supply-chain.md', // semiconductor lane b17
    '230-taiwan-inheritance-registration-deadline-unregistered-land.md', // inherit-20261005-I1
    '231-taiwan-estate-tax-2026-amendment-gifts-before-death.md', // inherit-20261005-I2
    '232-taiwan-intestate-succession-order-shares-representation.md', // inherit-20261005-I3
    '233-taiwan-parent-debt-renunciation-heir-in-japan.md', // inherit-20261005-I5
    '234-us-living-trust-will-taiwan-property.md', // inherit-20261005-I6
    '237-us-victim-scam-funds-taiwan-bank-complaint.md', // fraud lane b57
    '249-korean-national-dies-in-taiwan-inheritance-estate-tax.md', // inherit-20261005-I4
  ],
  'zh-hant': [
    '215-remaining-property-distribution-overseas-assets.md', // family lane b27
    '216-spouse-affair-evidence-damages-taiwan.md', // family lane b27
    '217-landlord-listing-stolen-fake-rental-deposit-taiwan.md', // fraud lane b05
    '222-taiwan-semiconductor-environmental-compliance-wastewater-judgments.md', // semiconductor lane b15
    '223-account-lending-prosecutor-summons-money-laundering-taiwan.md', // fraud lane b53
    '224-romance-scam-loan-or-fraud-evidence-taiwan.md', // fraud lane b53
    '229-taiwan-employee-stock-award-tax-deferral-industrial-innovation-act-19-1.md', // semiconductor lane b17
    '230-taiwan-inheritance-registration-deadline-unregistered-land.md', // inherit-20261005-I1
    '231-taiwan-estate-tax-2026-amendment-gifts-before-death.md', // inherit-20261005-I2
    '232-taiwan-intestate-succession-order-shares-representation.md', // inherit-20261005-I3
    '233-taiwan-parent-debt-renunciation-heir-in-japan.md', // inherit-20261005-I5
    '234-us-living-trust-will-taiwan-property.md', // inherit-20261005-I6
    '235-fraud-crime-prevention-act-2024-victims-taiwan.md', // fraud lane b57
    '236-fraud-complaint-filing-police-prosecutor-taiwan.md', // fraud lane b57
    '240-change-custody-visitation-refusal.md', // family lane b79
    '241-child-taken-abroad-taiwan-parent-remedies.md', // family lane b79
    '243-provisional-order-during-divorce-custody-support.md', // family lane b80
    '244-family-act-procedure-litigation-vs-non-contentious.md', // family lane b80
    '246-criminal-confiscation-return-to-fraud-victims-taiwan.md', // fraud lane b59
    '247-fraud-victim-provisional-attachment-security-taiwan.md', // fraud lane b59
    '249-korean-national-dies-in-taiwan-inheritance-estate-tax.md', // inherit-20261005-I4
  ],
  ja: [
    '218-japanese-resident-taiwan-account-lending-crime.md', // fraud lane b05
    '220-taiwan-semiconductor-chemicals-environment-permits-japanese.md', // semiconductor lane b15
    '225-japanese-victim-fraud-complaint-taiwan-account.md', // fraud lane b53
    '227-taiwan-origin-declaration-us-bound-exports-japanese-trading-companies.md', // semiconductor lane b17
    '230-taiwan-inheritance-registration-deadline-unregistered-land.md', // inherit-20261005-I1
    '231-taiwan-estate-tax-2026-amendment-gifts-before-death.md', // inherit-20261005-I2
    '232-taiwan-intestate-succession-order-shares-representation.md', // inherit-20261005-I3
    '233-taiwan-parent-debt-renunciation-heir-in-japan.md', // inherit-20261005-I5
    '234-us-living-trust-will-taiwan-property.md', // inherit-20261005-I6
    '239-taiwan-renewable-obligation-new-plants-energy-act-bill-japanese-makers.md', // semiconductor lane b19
    '242-child-abduction-taiwan-non-hague-japan.md', // family lane b79
    '248-japanese-subsidiary-taiwan-invoice-fraud-recovery.md', // fraud lane b59
    '249-korean-national-dies-in-taiwan-inheritance-estate-tax.md', // inherit-20261005-I4
  ],
  ko: [
    '219-taiwan-semiconductor-patent-litigation-korean-companies.md', // semiconductor lane b15
    '226-tsmc-former-executive-intel-noncompete-injunction-korean-employers.md', // semiconductor lane b17
    '230-taiwan-inheritance-registration-deadline-unregistered-land.md', // inherit-20261005-I1
    '231-taiwan-estate-tax-2026-amendment-gifts-before-death.md', // inherit-20261005-I2
    '232-taiwan-intestate-succession-order-shares-representation.md', // inherit-20261005-I3
    '233-taiwan-parent-debt-renunciation-heir-in-japan.md', // inherit-20261005-I5
    '234-us-living-trust-will-taiwan-property.md', // inherit-20261005-I6
    '238-korea-taiwan-tax-agreement-dispatched-engineers-permanent-establishment.md', // semiconductor lane b19
    '245-child-taken-to-taiwan-non-hague-korean-parent.md', // family lane b80
    '249-korean-national-dies-in-taiwan-inheritance-estate-tax.md', // inherit-20261005-I4
  ],
} as const;

/** Native audience columns published 2026-10-06. */
export const COUNTRY_COLUMN_FILES_20261006 = {
  ko: [
    '250-taiwan-stalking-harassment-act-written-warning-protection-order.md', // cols-20261006-C1
    '251-taiwan-small-claims-simplified-civil-procedure.md', // cols-20261006-C2
    '252-taiwan-workplace-sexual-harassment-employer-obligations.md', // cols-20261006-C3
    '253-taiwan-maternity-paternity-parental-leave-2026.md', // cols-20261006-C4
    '254-taiwan-apartment-management-committee-fees-rules.md', // cols-20261006-C5
    '255-taiwan-copyright-employee-freelancer-work-ownership.md', // cols-20261006-C6
    '256-taiwan-vat-foreign-digital-services-registration.md', // cols-20261006-C7
    '257-taiwan-naturalization-keep-original-nationality.md', // cols-20261006-C8
    '258-taiwan-dui-reach-beyond-drivers-seat.md', // gap1006-G1
    '259-taken-taiwan-police-station-first-24-hours-not-release.md', // gap1006-G2
    '260-foreigners-buying-property-in-taiwan.md', // gap1006-G3
    '275-taiwan-divorce-property-damages-support.md', // audit-split-1006
  ],
  en: [
    '250-taiwan-stalking-harassment-act-written-warning-protection-order.md', // cols-20261006-C1
    '251-taiwan-small-claims-simplified-civil-procedure.md', // cols-20261006-C2
    '252-taiwan-workplace-sexual-harassment-employer-obligations.md', // cols-20261006-C3
    '253-taiwan-maternity-paternity-parental-leave-2026.md', // cols-20261006-C4
    '254-taiwan-apartment-management-committee-fees-rules.md', // cols-20261006-C5
    '255-taiwan-copyright-employee-freelancer-work-ownership.md', // cols-20261006-C6
    '256-taiwan-vat-foreign-digital-services-registration.md', // cols-20261006-C7
    '257-taiwan-naturalization-keep-original-nationality.md', // cols-20261006-C8
    '258-taiwan-dui-reach-beyond-drivers-seat.md', // gap1006-G1
    '259-taken-taiwan-police-station-first-24-hours-not-release.md', // gap1006-G2
    '260-foreigners-buying-property-in-taiwan.md', // gap1006-G3
    '275-taiwan-divorce-property-damages-support.md', // audit-split-1006
  ],
  ja: [
    '250-taiwan-stalking-harassment-act-written-warning-protection-order.md', // cols-20261006-C1
    '251-taiwan-small-claims-simplified-civil-procedure.md', // cols-20261006-C2
    '252-taiwan-workplace-sexual-harassment-employer-obligations.md', // cols-20261006-C3
    '253-taiwan-maternity-paternity-parental-leave-2026.md', // cols-20261006-C4
    '254-taiwan-apartment-management-committee-fees-rules.md', // cols-20261006-C5
    '255-taiwan-copyright-employee-freelancer-work-ownership.md', // cols-20261006-C6
    '256-taiwan-vat-foreign-digital-services-registration.md', // cols-20261006-C7
    '257-taiwan-naturalization-keep-original-nationality.md', // cols-20261006-C8
    '258-taiwan-dui-reach-beyond-drivers-seat.md', // gap1006-G1
    '259-taken-taiwan-police-station-first-24-hours-not-release.md', // gap1006-G2
    '260-foreigners-buying-property-in-taiwan.md', // gap1006-G3
    '307-taiwan-divorce-children-custody-support-visitation.md', // audit-split-1006
    '275-taiwan-divorce-property-damages-support.md', // audit-split-1006
    '310-japanese-engineer-hired-by-taiwan-subsidiary-work-permit.md', // audit-split-1006
  ],
  'zh-hant': [
    '250-taiwan-stalking-harassment-act-written-warning-protection-order.md', // cols-20261006-C1
    '251-taiwan-small-claims-simplified-civil-procedure.md', // cols-20261006-C2
    '252-taiwan-workplace-sexual-harassment-employer-obligations.md', // cols-20261006-C3
    '253-taiwan-maternity-paternity-parental-leave-2026.md', // cols-20261006-C4
    '254-taiwan-apartment-management-committee-fees-rules.md', // cols-20261006-C5
    '255-taiwan-copyright-employee-freelancer-work-ownership.md', // cols-20261006-C6
    '256-taiwan-vat-foreign-digital-services-registration.md', // cols-20261006-C7
    '257-taiwan-naturalization-keep-original-nationality.md', // cols-20261006-C8
    '258-taiwan-dui-reach-beyond-drivers-seat.md', // gap1006-G1
    '259-taken-taiwan-police-station-first-24-hours-not-release.md', // gap1006-G2
    '260-foreigners-buying-property-in-taiwan.md', // gap1006-G3
    '308-taiwan-engineer-leaving-job-trade-secret-risk.md', // audit-split-1006
    '309-taiwan-semiconductor-core-key-technology-list-trade-secrets.md', // audit-split-1006
  ],
} as const;

/** Native audience columns published 2026-10-07. */
export const COUNTRY_COLUMN_FILES_20261007 = {
  ja: [
    '261-japanese-arrested-questioned-in-taiwan-interpreter-lawyer-detention.md', // ja-plan-20261006
    '262-taiwan-drunk-driving-thresholds-criminal-code-185-3-license-return-home.md', // ja-plan-20261006
    '263-japanese-will-effect-on-taiwan-real-estate-and-deposits.md', // ja-plan-20261006
    '264-taiwan-certified-letter-cunzheng-xinhan-vs-japanese-naiyo-shomei.md', // ja-plan-20261006
    '265-taiwan-distributor-registered-japanese-brand-trademark.md', // ja-plan-20261006
    '266-taiwan-rental-deposit-refund-two-months.md', // ja-plan-20261006
    '267-japan-taiwan-couple-marital-property-governing-law.md', // ja-plan-20261006
    '268-taiwan-labor-dispute-mediation-bureau-vs-court.md', // ja-plan-20261006
    '269-taiwan-medical-dispute-records-mediation-damages.md', // ja-plan-20261006
    '270-taiwan-company-setup-costs-japanese.md', // ja-plan-20261006
    '271-taiwan-traffic-accident-compensation-items-japanese.md', // ja-plan-20261006
    '272-taiwan-warning-account-frozen-japanese.md', // ja-plan-20261006
    '273-taiwan-national-security-act-core-technology-japanese-employers.md', // ja-plan-20261006
    '346-taiwan-distributor-agreement-termination-japanese-brand.md', // enja-inbound-20261007
    '347-taiwan-counterfeit-japanese-brand-customs-criminal-civil.md', // enja-inbound-20261007
    '348-taiwan-cross-border-ecommerce-consumer-protection-japanese-sellers.md', // enja-inbound-20261007
    '349-japanese-company-acquiring-taiwan-company-investment-review-merger-filing.md', // enja-inbound-20261007
    '350-taiwan-cannabis-cbd-penalties-japanese-travellers.md', // enja-inbound-20261007

    '401-taiwan-criminal-witness-summons-refuse-testimony.md', // criminal-20261007
    '402-taiwan-criminal-settlement-withdraw-complaint.md', // criminal-20261007
    '403-taiwan-non-prosecution-reconsideration-deadline.md', // criminal-20261007
    '404-taiwan-seized-phone-property-return.md', // criminal-20261007
  ],
  ko: [
    '401-taiwan-criminal-witness-summons-refuse-testimony.md', // criminal-20261007
    '402-taiwan-criminal-settlement-withdraw-complaint.md', // criminal-20261007
    '403-taiwan-non-prosecution-reconsideration-deadline.md', // criminal-20261007
    '404-taiwan-seized-phone-property-return.md', // criminal-20261007
  ],
  en: [
    '401-taiwan-criminal-witness-summons-refuse-testimony.md', // criminal-20261007
    '402-taiwan-criminal-settlement-withdraw-complaint.md', // criminal-20261007
    '403-taiwan-non-prosecution-reconsideration-deadline.md', // criminal-20261007
    '404-taiwan-seized-phone-property-return.md', // criminal-20261007
    '351-enforcing-us-arbitral-award-in-taiwan.md', // enja-inbound-20261007
    '352-hiring-in-taiwan-without-local-entity-eor-pe-work-permits.md', // enja-inbound-20261007
    '353-terminating-taiwan-distributor-us-exporter.md', // enja-inbound-20261007
    '354-unpaid-invoices-taiwan-buyer-payment-order-attachment.md', // enja-inbound-20261007
    '355-cannabis-thc-cbd-taiwan-penalties-us-visitors.md', // enja-inbound-20261007
  ],

  'zh-hant': [
    '401-taiwan-criminal-witness-summons-refuse-testimony.md', // criminal-20261007
    '402-taiwan-criminal-settlement-withdraw-complaint.md', // criminal-20261007
    '403-taiwan-non-prosecution-reconsideration-deadline.md', // criminal-20261007
    '404-taiwan-seized-phone-property-return.md', // criminal-20261007
  ],

  vi: [
    '401-taiwan-criminal-witness-summons-refuse-testimony.md', // criminal-20261007
    '402-taiwan-criminal-settlement-withdraw-complaint.md', // criminal-20261007
    '403-taiwan-non-prosecution-reconsideration-deadline.md', // criminal-20261007
    '404-taiwan-seized-phone-property-return.md', // criminal-20261007
  ],

} as const;

/** Native audience columns published 2026-10-13. */
export const COUNTRY_COLUMN_FILES_20261013 = {
  ko: [
    '518-recovering-unpaid-invoices-from-taiwan-customers.md', // gap1006-G4
    '519-taiwan-non-prosecution-reconsideration-private-prosecution.md', // gap1006-G5
    '520-taiwan-deferred-prosecution-conditions-complainant.md', // gap1006-G6
    '521-taiwan-summons-defendant-witness-warrant-wanted-notice.md', // gap1006-G7
    '522-taiwan-complaint-only-offense-settlement-withdrawal-deadline.md', // gap1006-G8
    '523-taiwan-criminal-appeal-twenty-days-third-instance-barred.md', // gap1006-G9
    '524-taiwan-sentence-fine-conversion-probation-deportation-foreigner.md', // gap1006-G10
  ],
  en: [
    '518-recovering-unpaid-invoices-from-taiwan-customers.md', // gap1006-G4
    '519-taiwan-non-prosecution-reconsideration-private-prosecution.md', // gap1006-G5
    '520-taiwan-deferred-prosecution-conditions-complainant.md', // gap1006-G6
    '521-taiwan-summons-defendant-witness-warrant-wanted-notice.md', // gap1006-G7
    '522-taiwan-complaint-only-offense-settlement-withdrawal-deadline.md', // gap1006-G8
    '523-taiwan-criminal-appeal-twenty-days-third-instance-barred.md', // gap1006-G9
    '524-taiwan-sentence-fine-conversion-probation-deportation-foreigner.md', // gap1006-G10
  ],
  ja: [
    '518-recovering-unpaid-invoices-from-taiwan-customers.md', // gap1006-G4
    '519-taiwan-non-prosecution-reconsideration-private-prosecution.md', // gap1006-G5
    '520-taiwan-deferred-prosecution-conditions-complainant.md', // gap1006-G6
    '521-taiwan-summons-defendant-witness-warrant-wanted-notice.md', // gap1006-G7
    '522-taiwan-complaint-only-offense-settlement-withdrawal-deadline.md', // gap1006-G8
    '523-taiwan-criminal-appeal-twenty-days-third-instance-barred.md', // gap1006-G9
    '524-taiwan-sentence-fine-conversion-probation-deportation-foreigner.md', // gap1006-G10
  ],
  'zh-hant': [
    '518-recovering-unpaid-invoices-from-taiwan-customers.md', // gap1006-G4
    '519-taiwan-non-prosecution-reconsideration-private-prosecution.md', // gap1006-G5
    '520-taiwan-deferred-prosecution-conditions-complainant.md', // gap1006-G6
    '521-taiwan-summons-defendant-witness-warrant-wanted-notice.md', // gap1006-G7
    '522-taiwan-complaint-only-offense-settlement-withdrawal-deadline.md', // gap1006-G8
    '523-taiwan-criminal-appeal-twenty-days-third-instance-barred.md', // gap1006-G9
    '524-taiwan-sentence-fine-conversion-probation-deportation-foreigner.md', // gap1006-G10
  ],
} as const;

/** Native audience columns published 2026-10-14. */
export const COUNTRY_COLUMN_FILES_20261014 = {
  ko: [
    '547-taiwan-civil-korean-documents-chinese-translations.md',
    '550-taiwan-investigation-korean-citizen-exit-restriction.md',
    '544-taiwan-subsidiary-korean-outward-investment-remittance.md',
    '540-taiwan-company-preincorporation-contracts-liability.md', // jp-us-kr-20261014
    '542-taiwan-civil-evidence-preservation-before-lawsuit.md',
    '543-taiwan-employee-criminal-questioning-company-paid-counsel.md',
    '603-taiwan-sick-leave-half-pay-ten-day-protection.md', // cols-20261013-C1
    '604-taiwan-tenant-early-lease-termination-notice-penalty.md', // cols-20261013-C4
    '605-taiwan-private-loan-interest-cap-iou-repayment.md', // cols-20261013-C5
    '606-taiwan-unpaid-wages-insolvent-employer-payment-fund.md', // cols-20261014-C1
    '607-taiwan-foreign-student-part-time-work-permit-hours.md', // cols-20261013-C6
    '608-taiwan-false-financial-report-investor-civil-damages.md', // cols-20261014-C3
    '609-taiwan-mistaken-bank-transfer-unjust-enrichment.md', // cols-20261014-C4
  ],
  en: [
    '549-taiwan-civil-us-company-opponent-document-production.md',
    '552-taiwan-us-citizen-arrest-ait-local-defense.md',
    '546-taiwan-investment-delaware-llc-identity-authority.md',
    '540-taiwan-company-preincorporation-contracts-liability.md', // jp-us-kr-20261014
    '542-taiwan-civil-evidence-preservation-before-lawsuit.md',
    '543-taiwan-employee-criminal-questioning-company-paid-counsel.md',
    '603-taiwan-sick-leave-half-pay-ten-day-protection.md', // cols-20261013-C1
    '604-taiwan-tenant-early-lease-termination-notice-penalty.md', // cols-20261013-C4
    '605-taiwan-private-loan-interest-cap-iou-repayment.md', // cols-20261013-C5
    '606-taiwan-unpaid-wages-insolvent-employer-payment-fund.md', // cols-20261014-C1
    '607-taiwan-foreign-student-part-time-work-permit-hours.md', // cols-20261013-C6
    '608-taiwan-false-financial-report-investor-civil-damages.md', // cols-20261014-C3
    '609-taiwan-mistaken-bank-transfer-unjust-enrichment.md', // cols-20261014-C4
  ],
  ja: [
    '548-taiwan-civil-japanese-company-litigation-authority.md',
    '551-taiwan-police-japanese-interpretation-record-corrections.md',
    '545-taiwan-investment-japanese-company-documents-authentication.md',
    '540-taiwan-company-preincorporation-contracts-liability.md', // jp-us-kr-20261014
    '542-taiwan-civil-evidence-preservation-before-lawsuit.md',
    '543-taiwan-employee-criminal-questioning-company-paid-counsel.md',
    '603-taiwan-sick-leave-half-pay-ten-day-protection.md', // cols-20261013-C1
    '604-taiwan-tenant-early-lease-termination-notice-penalty.md', // cols-20261013-C4
    '605-taiwan-private-loan-interest-cap-iou-repayment.md', // cols-20261013-C5
    '606-taiwan-unpaid-wages-insolvent-employer-payment-fund.md', // cols-20261014-C1
    '607-taiwan-foreign-student-part-time-work-permit-hours.md', // cols-20261013-C6
    '608-taiwan-false-financial-report-investor-civil-damages.md', // cols-20261014-C3
    '609-taiwan-mistaken-bank-transfer-unjust-enrichment.md', // cols-20261014-C4
  ],
  'zh-hant': [
    '603-taiwan-sick-leave-half-pay-ten-day-protection.md', // cols-20261013-C1
    '604-taiwan-tenant-early-lease-termination-notice-penalty.md', // cols-20261013-C4
    '605-taiwan-private-loan-interest-cap-iou-repayment.md', // cols-20261013-C5
    '606-taiwan-unpaid-wages-insolvent-employer-payment-fund.md', // cols-20261014-C1
    '607-taiwan-foreign-student-part-time-work-permit-hours.md', // cols-20261013-C6
    '608-taiwan-false-financial-report-investor-civil-damages.md', // cols-20261014-C3
    '609-taiwan-mistaken-bank-transfer-unjust-enrichment.md', // cols-20261014-C4
  ],
} as const;

/** Fictional dashcam scenarios, authored only in Korean and Traditional Chinese. */
export const TRAFFIC_SCENE_COLUMN_FILES_20261014 = {
  ko: [
    '601-taiwan-double-yellow-uturn-dashcam-liability.md',
    '602-taiwan-rain-rear-end-braking-dashcam.md',
  ],
  'zh-hant': [
    '601-taiwan-double-yellow-uturn-dashcam-liability.md',
    '602-taiwan-rain-rear-end-braking-dashcam.md',
  ],
} as const;

/** Reviewed fictional traffic scenes: scooter in three languages, four further cases in Korean and Traditional Chinese. */
export const TRAFFIC_SCENE_COLUMN_FILES_20261015 = {
  ko: [
    '625-taiwan-unsignalized-roundabout-entry-collision.md',
    '626-taiwan-red-signal-straight-stop-line-collision.md',
    '627-taiwan-oneway-wrongway-head-on-collision.md',
    '628-taiwan-parked-car-collision-external-video-evidence.md',
    '611-taiwan-scooter-outer-lane-left-turn-dashcam.md',
    '621-taiwan-lane-ending-merge-dashcam.md',
    '622-taiwan-equal-road-uncontrolled-intersection-dashcam.md',
    '623-taiwan-opposing-turns-single-lane-collision.md',
    '624-taiwan-mountain-road-meeting-collision.md',
  ],
  'zh-hant': [
    '625-taiwan-unsignalized-roundabout-entry-collision.md',
    '626-taiwan-red-signal-straight-stop-line-collision.md',
    '627-taiwan-oneway-wrongway-head-on-collision.md',
    '628-taiwan-parked-car-collision-external-video-evidence.md',
    '611-taiwan-scooter-outer-lane-left-turn-dashcam.md',
    '621-taiwan-lane-ending-merge-dashcam.md',
    '622-taiwan-equal-road-uncontrolled-intersection-dashcam.md',
    '623-taiwan-opposing-turns-single-lane-collision.md',
    '624-taiwan-mountain-road-meeting-collision.md',
  ],
  en: ['611-taiwan-scooter-outer-lane-left-turn-dashcam.md'],
} as const;

export const TRAFFIC_SCENE_COLUMN_FILES_20261021 = {
  ko: ['641-taiwan-right-turn-crosswalk-pedestrian-dashcam.md'],
  'zh-hant': ['641-taiwan-right-turn-crosswalk-pedestrian-dashcam.md'],
  en: ['641-taiwan-right-turn-crosswalk-pedestrian-dashcam.md'],
} as const;

export const TRAFFIC_SCENE_COLUMN_FILES_20261031 = {
  ko: ['975-taiwan-stop-line-reversing-scooter-dashcam.md'],
  'zh-hant': ['975-taiwan-stop-line-reversing-scooter-dashcam.md'],
  en: ['975-taiwan-stop-line-reversing-scooter-dashcam.md'],
} as const;

/** Traffic judgment column published 2026-11-03 (cols-c). */
export const TRAFFIC_JUDGMENT_COLUMN_FILES_20261103 = {
  ko: ['976-taiwan-uninsured-scooter-fund-recourse-after-leaving.md', '977-taiwan-rental-car-uninsured-driver-fund-recourse.md', '978-taiwan-unlicensed-victim-no-contributory-negligence.md', '979-taiwan-forklift-road-death-employer-settlement-fund.md', '980-taiwan-delayed-dementia-diagnosis-causation-helmet.md'],
  'zh-hant': ['976-taiwan-uninsured-scooter-fund-recourse-after-leaving.md', '977-taiwan-rental-car-uninsured-driver-fund-recourse.md', '978-taiwan-unlicensed-victim-no-contributory-negligence.md', '979-taiwan-forklift-road-death-employer-settlement-fund.md', '980-taiwan-delayed-dementia-diagnosis-causation-helmet.md'],
  en: ['976-taiwan-uninsured-scooter-fund-recourse-after-leaving.md', '977-taiwan-rental-car-uninsured-driver-fund-recourse.md', '978-taiwan-unlicensed-victim-no-contributory-negligence.md', '979-taiwan-forklift-road-death-employer-settlement-fund.md', '980-taiwan-delayed-dementia-diagnosis-causation-helmet.md'],
} as const;

/** Native WORLD audience columns published 2026-11-06 (world-columns-20261106: one article per locale 1149–1166, no English twin). */
export const WORLD_COLUMN_FILES_20261106: Readonly<Record<string, readonly string[]>> = {
  bg: ['1158-taiwan-police-custody-camera-memory-card-destruction.md'], // world-columns-20261106
  bn: ['1149-taiwan-labor-insurance-benefit-protected-account-attachment.md'], // world-columns-20261106
  ca: ['1165-taiwan-comic-mechanism-experiment-video-copyright.md'], // world-columns-20261106
  et: ['1164-taiwan-ev-charging-kwh-meter-verification.md'], // world-columns-20261106
  fa: ['1151-taiwan-drunk-driving-prior-record-pretrial-detention-risk.md'], // world-columns-20261106
  hr: ['1159-taiwan-xturn-cashback-shopping-multilevel-marketing-report.md'], // world-columns-20261106
  is: ['1166-taiwan-tex-ray-investor-claim-registration-purchase-windows.md'], // world-columns-20261106
  km: ['1155-taiwan-departing-principal-contractor-safety-coordination.md'], // world-columns-20261106
  lt: ['1162-taiwan-inherited-readjusted-land-first-transfer-tax-relief.md'], // world-columns-20261106
  lv: ['1163-taiwan-serious-illness-certificate-vehicle-license-tax-exemption.md'], // world-columns-20261106
  mn: ['1156-taiwan-unlisted-stock-seller-repurchase-transaction-tax-refund.md'], // world-columns-20261106
  my: ['1152-taiwan-personal-use-mosquito-repellent-online-resale.md'], // world-columns-20261106
  ne: ['1154-taiwan-forfeited-property-sale-deposit-other-income-tax.md'], // world-columns-20261106
  sk: ['1157-taiwan-utility-model-numeric-range-disclaimer.md'], // world-columns-20261106
  sl: ['1161-taiwan-avoided-wastewater-treatment-cost-recovery.md'], // world-columns-20261106
  sr: ['1160-taiwan-unauthorized-phone-forged-message-document-offenses.md'], // world-columns-20261106
  ta: ['1153-taiwan-construction-method-promotion-advertising-service-trademark-use.md'], // world-columns-20261106
  ur: ['1150-taiwan-organ-removal-disability-insurance-diagnosis-timing.md'], // world-columns-20261106
};

/** Taiwan business columns Wave 2 across eight reader regions, published 2026-11-27. */
export const GLOBAL_BIZ_W2_COLUMN_FILES_20261127: Readonly<Record<string, readonly string[]>> = {
  'ar': [
    '1536-middle-east-investors-taiwan-close-company-preferred-shares-transfer-restrictions.md',
    '1537-middle-east-food-dates-halal-products-taiwan-import-registration-labeling-rules.md',
    '1538-middle-east-subsidiary-taiwan-vat-corporate-tax-five-percent-surtax-fx-declaration.md',
    '1539-middle-east-businesses-taiwan-commercial-lease-five-year-notarization-rent-withholding.md',
    '1540-middle-east-companies-taiwan-trade-secrets-non-compete-software-ip-ownership.md',
  ],
  'en': [
    '1511-us-hardware-iot-taiwan-bsmi-ncc-product-certification-import-rules.md',
    '1512-us-brands-taiwan-resale-price-maintenance-map-vertical-restraints-fair-trade-act.md',
    '1513-us-companies-taiwan-electronic-signatures-act-2024-corporate-seals.md',
    '1514-us-medtech-taiwan-medical-device-registration-qms-tfda-rules.md',
    '1515-us-exporters-taiwan-product-liability-importer-strict-liability-recalls.md',
    '1521-singapore-subsidiaries-taiwan-work-rules-thirty-employees-labor-management-conference.md',
    '1522-singapore-food-beverage-brands-taiwan-import-registration-labeling-health-food-rules.md',
    '1523-singapore-brands-taiwan-influencer-endorsement-comparative-advertising-fair-trade-act.md',
    '1524-singapore-owned-taiwan-subsidiary-company-act-22-1-beneficial-ownership-ctp-filing.md',
    '1525-singapore-employers-taiwan-six-percent-labor-pension-foreign-professionals-rules.md',
  ],
  'ja': [
    '1501-taiwan-bsmi-ncc-product-certification-japanese-electronics-iot-importers.md',
    '1502-taiwan-electronic-signatures-act-2024-corporate-seals-japanese-subsidiaries.md',
    '1503-japanese-sake-whisky-taiwan-alcohol-import-license-online-sales-ban.md',
    '1504-taiwan-factory-registration-thresholds-zoning-japanese-manufacturers.md',
    '1505-taiwan-influencer-endorsement-comparative-advertising-fair-trade-act-japanese-brands.md',
  ],
  'ko': [
    '1506-taiwan-cross-border-ecommerce-seven-day-return-exceptions-korean-brands.md',
    '1507-taiwan-work-rules-thirty-employees-labor-management-conference-korean-subsidiaries.md',
    '1508-taiwan-bsmi-ncc-product-certification-korean-beauty-devices-electronics.md',
    '1509-taiwan-product-liability-importer-strict-liability-recall-korean-exporters.md',
    '1510-taiwan-influencer-kol-endorsement-false-advertising-fair-trade-act-korean-brands.md',
  ],
  'ms': [
    '1516-malaysian-brands-taiwan-trademark-registration-opposition-customs-protection.md',
    '1517-malaysian-businesses-taiwan-commercial-lease-five-year-notarization-rent-withholding.md',
    '1518-malaysian-brands-franchising-taiwan-fair-trade-ten-day-disclosure-rules.md',
    '1519-malaysian-subsidiary-taiwan-vat-uniform-invoices-corporate-tax-five-percent-surtax.md',
    '1520-malaysian-exporters-taiwan-unpaid-invoices-payment-order-provisional-attachment.md',
  ],
  'vi': [
    '1531-vietnamese-brands-taiwan-trademark-first-to-file-chinese-name-customs-protection.md',
    '1532-vietnamese-businesses-taiwan-commercial-lease-five-year-notarization-rent-withholding.md',
    '1533-vietnamese-subsidiary-taiwan-vat-uniform-invoices-corporate-tax-five-percent-surtax.md',
    '1534-vietnamese-companies-enforcing-arbitral-awards-court-judgments-provisional-attachment-taiwan.md',
    '1535-vietnamese-employers-taiwan-work-rules-labor-management-conference-six-percent-pension.md',
  ],
  'zh-hant': [
    '1526-hong-kong-startups-taiwan-close-company-preferred-shares-transfer-restrictions.md',
    '1527-hong-kong-brands-taiwan-trademark-first-to-file-chinese-name-customs-recordation.md',
    '1528-hong-kong-food-supplements-taiwan-import-registration-labeling-health-food-rules.md',
    '1529-hong-kong-employers-taiwan-work-rules-thirty-employees-labor-management-conference.md',
    '1530-hong-kong-companies-taiwan-electronic-signatures-act-2024-corporate-seals.md',
  ],
};

/** Taiwan business columns across eight reader regions, published 2026-11-24. */
export const GLOBAL_BIZ_COLUMN_FILES_20261124: Readonly<Record<string, readonly string[]>> = {
  'ar': [
    '1429-middle-east-investor-taiwan-company-setup-investment-approval-capital-documents.md',
    '1430-saudi-taiwan-tax-agreement-gulf-investors-withholding-tax-dividends-royalties.md',
    '1431-middle-east-brand-taiwan-trademark-registration-first-to-file-customs-protection.md',
  ],
  'en': [
    '1414-us-brand-taiwan-first-to-file-trademark-chinese-name-customs-enforcement.md',
    '1415-us-company-taiwan-close-company-venture-equity-veto-rights.md',
    '1416-us-company-taiwan-personal-data-cross-border-transfer-saas-compliance.md',
    '1420-singapore-holding-company-taiwan-investment-screening-mainland-capital-rules.md',
    '1421-singapore-brand-franchising-taiwan-fair-trade-disclosure-ten-day-rule.md',
    '1422-singapore-company-taiwan-employment-non-compete-severance-trade-secrets.md',
  ],
  'ja': [
    '1408-taiwan-work-rules-labor-management-conference-30-employees-japanese-subsidiary.md',
    '1409-taiwan-business-entity-sole-proprietorship-limited-company-japanese-founders.md',
    '1410-taiwan-commercial-lease-notarization-five-year-rule-japanese-shops.md',
  ],
  'ko': [
    '1411-taiwan-close-company-korean-startup-joint-venture-equity-control.md',
    '1412-korean-food-supplements-taiwan-import-labeling-health-food-rules.md',
    '1413-taiwan-commercial-lease-five-year-notarization-rent-withholding-korean-business.md',
  ],
  'ms': [
    '1417-malaysia-taiwan-tax-agreement-dividends-royalties-withholding-business.md',
    '1418-malaysian-food-beverage-import-taiwan-registration-labeling-rules.md',
    '1419-malaysian-founder-taiwan-company-investment-manager-work-permit-renewal.md',
  ],
  'vi': [
    '1426-vietnam-taiwan-tax-agreement-dividends-royalties-service-withholding-business.md',
    '1427-vietnamese-food-agricultural-products-import-taiwan-registration-labeling-inspection.md',
    '1428-vietnamese-investor-company-setup-taiwan-investment-approval-manager-work-permit.md',
  ],
  'zh-hant': [
    '1423-hong-kong-entrepreneur-taiwan-investment-residence-six-million-business-operations.md',
    '1424-hong-kong-founder-taiwan-sole-proprietorship-vs-limited-company-tax-invoice.md',
    '1425-hong-kong-company-taiwan-no-tax-treaty-withholding-service-article-25.md',
  ],
};

/** Fully reviewed locales published 2026-11-24: 1432 (vi, foreigners buying an existing Taiwan company) and Neon lane column 1441 (ja, en, vi, short-term rentals). */
export const COLUMN_FILES_20261124_NEON_SHELF_PARTIAL1: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1441-taiwan-short-term-rental-daily-rent-apartment-illegal-hotel-fines.md',
  ],
  'ja': [
    '1441-taiwan-short-term-rental-daily-rent-apartment-illegal-hotel-fines.md',
  ],
  'vi': [
    '1432-taiwan-company-share-transfer-foreign-buyer-approval-bank-account-risks.md',
    '1441-taiwan-short-term-rental-daily-rent-apartment-illegal-hotel-fines.md',
  ],
};

/** Further fully reviewed native-locale columns from the Neon lanes published 2026-11-24 (1441-zh-hant 1444-en 1434-zh-hant 1436-ja). */
export const COLUMN_FILES_20261124_NEON_PARTIAL2: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1444-taiwan-online-purchase-seven-day-return-exceptions.md',
  ],
  'ja': [
    '1436-taiwan-online-shopping-imports-customs-duty-free-threshold-personal-use.md',
  ],
  'zh-hant': [
    '1434-taiwan-company-registered-address-virtual-office-home-registration.md',
    '1441-taiwan-short-term-rental-daily-rent-apartment-illegal-hotel-fines.md',
  ],
};

/** Native-locale columns from the Neon lane (s), batch 1, published 2026-11-24 (only fully reviewed locales). */
export const NEON_S_COLUMN_FILES_20261124_B1_1124224106_1443ZH: Readonly<Record<string, readonly string[]>> = {
  'zh-hant': [
    '1443-taiwan-foreign-employee-labor-insurance-pension-leaving-taiwan.md',
  ],
};

/** Native-locale columns from the Neon lane (m), batch 1, published 2026-11-24 (only fully reviewed locales). */
export const NEON_M_COLUMN_FILES_20261124_B1_1125035617: Readonly<Record<string, readonly string[]>> = {
  'ja': [
    '1434-taiwan-company-registered-address-virtual-office-home-registration.md',
  ],
};

/** Native-locale columns from the Neon lane (bulk), batch 1, published 2026-11-25 (only fully reviewed locales). */
export const NEON_BULK_COLUMN_FILES_20261125_B1_1125074127: Readonly<Record<string, readonly string[]>> = {
  'zh-hant': [
    '1469-taiwan-migrant-worker-wage-deduction-dormitory-food-fees-limits.md',
  ],
};

/** Native-locale columns from the Neon lane (m), batch 2, published 2026-11-25 (only fully reviewed locales). */
export const NEON_M_COLUMN_FILES_20261125_B2_1125080630: Readonly<Record<string, readonly string[]>> = {
  'ja': [
    '1438-taiwan-former-director-name-still-registered-liability.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202: Readonly<Record<string, readonly string[]>> = {
  'ko': [
    '1626-taiwan-resident-foreigner-183-days-counting-rule-tax-resident-status-korean.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_D: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1603-taiwan-pedestrian-hit-by-car-crosswalk-fault-claim-evidence-foreign-visitor.md',
    '1606-taiwan-foreign-individual-brokerage-account-securities-transaction-tax-capital-gains.md',
    '1610-taiwan-deceased-parent-bank-account-access-inheritance-tax-clearance-foreign-heirs.md',
    '1614-taiwan-employer-transfers-job-duties-or-location-five-principles-refuse-resignation-severance.md',
  ],
  'ja': [
    '1602-taiwan-traffic-accident-apology-at-scene-admission-of-fault-police-report.md',
    '1604-taiwan-subsidiary-representative-change-registration-seal-filing-japanese-parent.md',
    '1609-taiwan-foreign-heir-inherits-taiwan-land-restrictions-disposal-japanese.md',
  ],
  'ko': [
    '1600-taiwan-traffic-accident-settlement-signed-then-sequelae-additional-claim.md',
    '1605-taiwan-verbal-order-no-written-contract-line-messages-payment-claim.md',
    '1608-taiwan-crypto-exchange-account-frozen-suspicious-transaction-aml-response.md',
    '1612-taiwan-criminal-complaint-six-month-deadline-from-knowing-offender-foreigner-victim.md',
    '1620-taiwan-foreign-individual-sole-proprietorship-vs-limited-company-choice.md',
    '1621-taiwan-futures-trading-tax-individual-index-futures-transaction-tax-loss-offset.md',
    '1624-taiwan-corporate-income-tax-loss-carryforward-ten-years-conditions-korean-subsidiary.md',
    '1625-taiwan-arc-extension-denied-reasons-appeal-window-korean-resident.md',
    '1627-taiwan-custody-parental-authority-after-divorce-korean-parent-visitation-travel-abroad.md',
    '1628-taiwan-holographic-will-requirements-handwritten-date-signature-korean-heir-validity.md',
    '1629-taiwan-landlord-sells-house-during-lease-tenant-rights-sale-does-not-break-lease.md',
    '1630-taiwan-payment-order-procedure-debtor-objection-twenty-days-korean-creditor.md',
    '1631-taiwan-traffic-accident-police-report-record-request-korean-victim-documents.md',
    '1633-taiwan-semiconductor-supplier-nda-trade-secret-korean-engineer-job-change-competitor.md',
    '1636-taiwan-pet-import-quarantine-microchip-rabies-korean-owner-moving-dog.md',
  ],
  'vi': [
    '1601-taiwan-traffic-accident-solatium-pain-and-suffering-amount-evidence.md',
    '1611-taiwan-lost-or-stolen-arc-report-reissue-before-exit.md',
    '1616-taiwan-rental-deposit-return-two-month-cap-landlord-refuses-deductions-vietnamese-tenant.md',
  ],
  'zh-hant': [
    '1607-taiwan-resident-foreigner-dividend-income-combined-vs-separate-taxation.md',
    '1615-taiwan-line-threat-messages-screenshot-evidence-intimidation-complaint.md',
    '1619-taiwan-insurance-claim-two-year-limitation-notice-delay-denial.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_F: Readonly<Record<string, readonly string[]>> = {
  'ko': [
    '1637-taiwan-company-capital-reduction-creditor-notice-procedure-korean-parent.md',
    '1642-taiwan-gold-card-employment-spouse-children-dependent-residence-rules-korean.md',
    '1643-taiwan-foreign-professional-salary-income-tax-return-spouse-dependents-deduction.md',
    '1644-taiwan-alimony-property-division-after-divorce-marital-property-korean-spouse-claim.md',
    '1648-taiwan-traffic-accident-fault-ratio-expert-committee-review-appeal-korean-driver.md',
    '1650-taiwan-semiconductor-equipment-supply-contract-delay-penalty-acceptance-test-korean.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_H: Readonly<Record<string, readonly string[]>> = {
  'ja': [
    '1653-taiwan-student-tuition-refund-private-language-school-closing-contract-japanese.md',
  ],
  'ko': [
    '1655-taiwan-crypto-exchange-withdrawal-limit-travel-rule-foreign-user-aml-kyc.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_I: Readonly<Record<string, readonly string[]>> = {
  'ko': [
    '1656-taiwan-drug-possession-prescription-medication-korean-traveler-adhd-customs-criminal.md',
    '1657-taiwan-wage-deduction-penalty-employer-fine-payroll-lawful-deductions.md',
    '1658-taiwan-business-tax-vat-foreign-company-zero-rate-export-services-registration.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_J: Readonly<Record<string, readonly string[]>> = {
  'ja': [
    '1660-taiwan-foreigner-income-tax-return-online-tax-agent-japanese-resident-steps.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_K: Readonly<Record<string, readonly string[]>> = {
  'ko': [
    '1662-taiwan-heir-property-division-agreement-register-land-korean-co-heirs-signature.md',
    '1663-taiwan-foreigner-buying-apartment-restrictions-mortgage-loan-requirements-korean.md',
    '1664-taiwan-contract-breach-liquidated-damages-court-reduce-penalty-korean-supplier.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_M: Readonly<Record<string, readonly string[]>> = {
  'ko': [
    '1623-taiwan-foreign-employee-resignation-notice-period-labor-standards-act-article-15-korean.md',
    '1638-taiwan-crypto-gains-income-tax-classification-sale-exchange-personal-reporting.md',
    '1645-taiwan-inheritance-renunciation-three-months-court-filing-korean-heir-debts.md',
    '1646-taiwan-deposit-return-after-repair-damage-claims-photo-evidence-handover-checklist.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_N: Readonly<Record<string, readonly string[]>> = {
  'ja': [
    '1666-taiwan-patent-infringement-warning-letter-japanese-manufacturer-response-invalidity.md',
    '1677-taiwan-rental-income-individual-tax-japanese-landlord-deduction-rate.md',
    '1680-taiwan-presale-house-contract-delay-delivery-compensation-japanese-buyer-remedies.md',
    '1684-taiwan-semiconductor-materials-supplier-japanese-company-export-control-compliance-contract.md',
  ],
  'ko': [
    '1667-taiwan-tsmc-supplier-contract-confidentiality-audit-clause-korean-vendor-risk.md',
    '1682-taiwan-traffic-accident-rental-car-korean-tourist-damage-deposit-insurance-gap.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_L: Readonly<Record<string, readonly string[]>> = {
  'ko': [
    '1622-taiwan-fraud-victim-remittance-bank-account-freeze-warning-account-release-korean.md',
    '1652-taiwan-doxxing-private-photo-sharing-line-group-privacy-violation-criminal-civil.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_Q: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1702-taiwan-emergency-room-bill-dispute-hospital-billing-foreign-patient-complaint.md',
    '1703-taiwan-pdpa-foreign-company-customer-data-transfer-overseas-parent-restrictions.md',
  ],
  'vi': [
    '1704-taiwan-vietnamese-student-tuition-fee-dispute-university-expelled-visa-impact.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_P: Readonly<Record<string, readonly string[]>> = {
  'ja': [
    '1692-taiwan-permanent-establishment-japanese-company-sales-rep-in-taiwan-tax-risk.md',
    '1694-taiwan-severance-pay-pension-lump-sum-tax-treatment-japanese-employee-leaving.md',
    '1697-taiwan-rental-subleasing-without-landlord-consent-japanese-tenant-risk-termination.md',
    '1698-taiwan-contract-governing-law-clause-jurisdiction-clause-japanese-company-taiwan-court.md',
  ],
  'ko': [
    '1690-taiwan-cyber-fraud-romance-scam-korean-victim-evidence-report-165-process.md',
    '1699-taiwan-traffic-accident-bicycle-ubike-collision-foreigner-injury-fault-claim.md',
  ],
  'zh-hant': [
    '1687-taiwan-neighbor-noise-dispute-mediation-police-fine-social-order-maintenance.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_O: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1670-taiwan-driving-school-license-conversion-foreign-license-exchange-resident-requirements.md',
    '1685-taiwan-private-health-insurance-claim-denied-foreign-resident-appeal-ombudsman.md',
  ],
  'ja': [
    '1669-taiwan-data-breach-notification-japanese-subsidiary-pdpa-obligation-fine.md',
    '1672-taiwan-etf-dividend-japanese-resident-withholding-supplementary-premium-combined-tax.md',
    '1675-taiwan-subsidiary-unified-invoice-gui-issuing-obligation-japanese-company.md',
    '1683-taiwan-trademark-license-agreement-registration-japanese-licensor-franchise.md',
  ],
  'ko': [
    '1673-taiwan-assault-mutual-fight-police-report-injury-certificate-compromise-korean.md',
    '1674-taiwan-workplace-bullying-boss-harassment-evidence-complaint-labor-bureau.md',
    '1678-taiwan-child-support-after-divorce-calculation-enforcement-korean-parent-abroad.md',
    '1679-taiwan-inheritance-claim-legal-heirs-order-spouse-share-korean-surviving-spouse.md',
    '1681-taiwan-cross-border-ecommerce-seller-consumer-protection-return-korean-brand-compliance.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_S: Readonly<Record<string, readonly string[]>> = {
  'ja': [
    '1706-taiwan-structured-note-sale-suitability-complaint-japanese-investor-bank.md',
    '1709-taiwan-year-end-tax-filing-provisional-payment-august-japanese-subsidiary.md',
  ],
  'ko': [
    '1707-taiwan-defamation-online-review-business-owner-suit-criminal-vs-civil-korean-restaurant.md',
    '1708-taiwan-maternity-leave-job-security-pregnant-employee-dismissal-prohibited.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_R: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1700-taiwan-trade-secret-protection-employee-departure-injunction-foreign-company-evidence.md',
  ],
  'ja': [
    '1686-taiwan-camera-cctv-restaurant-recording-customers-japanese-owner-privacy-limit.md',
    '1689-taiwan-stock-account-inheritance-securities-transfer-japanese-heir-brokerage-process.md',
    '1696-taiwan-inheritance-estate-administrator-executor-appointment-japanese-heir-court.md',
    '1701-taiwan-semiconductor-factory-dispatch-engineers-japanese-vendor-labor-law-contracts.md',
  ],
  'ko': [
    '1691-taiwan-annual-leave-unused-payout-calculation-resignation-days-balance.md',
    '1693-taiwan-visitor-visa-extension-overstay-fine-voluntary-departure-korean-traveler.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_T2: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1711-taiwan-foreign-resident-income-tax-first-year-arrival-split-year-183-days.md',
    '1717-taiwan-design-patent-registration-grace-period-foreign-applicant-priority.md',
    '1718-taiwan-semiconductor-supplier-ip-ownership-joint-development-agreement-us-company.md',
    '1720-taiwan-revenge-porn-deepfake-image-abuse-victim-report-takedown-criminal.md',
  ],
  'es': [
    '1721-taiwan-latin-american-student-scholarship-work-hours-residence-card-renewal-conditions.md',
  ],
  'ja': [
    '1714-taiwan-condominium-management-fee-arrears-japanese-owner-lien-restriction.md',
    '1715-taiwan-consumer-complaint-defective-product-japanese-resident-1950-hotline-mediation.md',
  ],
  'zh-hant': [
    '1719-taiwan-life-insurance-beneficiary-change-without-notice-dispute-insured-consent.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_U2: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1723-taiwan-foreign-investor-stock-gains-exemption-offshore-investor-fini-sell-taxes.md',
    '1726-taiwan-foreign-company-withholding-on-service-fees-paid-to-us-contractor-21-percent.md',
    '1728-taiwan-us-citizen-taiwan-tax-return-foreign-income-reporting-basic-tax.md',
    '1731-taiwan-foreign-individual-buy-apartment-title-registration-process-notary-escrow.md',
    '1732-taiwan-arbitration-clause-taiwan-court-enforce-foreign-arbitral-award-us-company.md',
    '1740-taiwan-crypto-exchange-locked-account-us-user-consumer-protection-complaint-process.md',
  ],
  'ko': [
    '1727-taiwan-spouse-visa-divorce-after-arc-lose-status-korean-spouse-protect.md',
  ],
  'zh-hant': [
    '1734-taiwan-trademark-opposition-deadline-three-months-publication-evidence-submit.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_V: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1735-taiwan-chip-export-license-us-restrictions-taiwan-subsidiary-compliance-contract-flowdown.md',
  ],
  'fr': [
    '1738-taiwan-french-student-erasmus-exchange-taiwan-university-housing-contract-dispute.md',
  ],
  'ja': [
    '1739-taiwan-subsidiary-articles-of-incorporation-amendment-registration-japanese-parent.md',
  ],
  'zh-hant': [
    '1737-taiwan-hacked-line-account-fraud-friends-victims-liability-account-owner.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_X: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1746-taiwan-child-abduction-hague-convention-taiwan-not-party-parent-return-options.md',
    '1747-taiwan-intestate-estate-foreign-national-dies-in-taiwan-assets-bank-property-heirs-process.md',
  ],
  'zh-hant': [
    '1745-taiwan-gift-tax-family-loan-interest-free-imputed-gift-parents-to-child.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_Y: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1748-taiwan-landlord-entry-without-notice-privacy-tenant-eviction-notice-legal-process.md',
    '1749-taiwan-contract-electronic-signature-validity-email-agreement-foreign-company-evidence.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_Z: Readonly<Record<string, readonly string[]>> = {
  'th': [
    '1755-taiwan-thai-student-part-time-work-permit-hour-limit-employer-penalty.md',
  ],
  'vi': [
    '1753-taiwan-vietnamese-worker-work-injury-hospital-labor-insurance-claim-employer-refuse-pay.md',
    '1754-taiwan-vietnamese-worker-phone-privacy-employer-check-messages-limits.md',
  ],
  'zh-hant': [
    '1752-taiwan-semiconductor-subcontractor-employee-secret-leak-nda-liquidated-damages.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_A1: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1757-taiwan-margin-trading-forced-liquidation-brokerage-dispute-foreign-account-holder.md',
    '1760-taiwan-tax-audit-notice-subsidiary-response-deadline-us-parent.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_B1: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1764-taiwan-life-insurance-proceeds-beneficiary-vs-estate-creditors-inheritance-dispute.md',
    '1765-taiwan-rent-increase-lease-renewal-notice-foreign-tenant-negotiation-rights.md',
    '1766-taiwan-small-claims-procedure-limit-amount-foreigner-sue-without-lawyer-process.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_C1: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1767-taiwan-traffic-accident-foreigner-driving-license-foreign-international-permit-validity-crash.md',
  ],
  'es': [
    '1770-taiwan-latin-american-visitor-hospital-emergency-nhi-not-covered-bill-payment-rights.md',
  ],
  'vi': [
    '1768-taiwan-vietnamese-brand-trademark-registration-taiwan-first-to-file-enforcement.md',
  ],
  'zh-hant': [
    '1769-taiwan-supplier-qualification-audit-esg-compliance-clause-vendor-termination-risk.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_D1: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1774-taiwan-employment-contract-english-version-vs-chinese-governing-language-dispute.md',
  ],
  'es': [
    '1777-taiwan-expat-spanish-speaking-resident-income-tax-filing-tax-agent-first-year.md',
  ],
  'zh-hant': [
    '1772-taiwan-crypto-p2p-usdt-trading-aml-risk-bank-account-frozen-return-funds.md',
    '1775-taiwan-profit-seeking-enterprise-income-tax-undistributed-earnings-5-percent.md',
    '1778-taiwan-adoption-foreign-child-stepchild-court-approval-requirements-assess.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_E1: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1779-taiwan-joint-account-spouse-death-freeze-withdraw-rights-bank-foreign-spouse.md',
    '1782-taiwan-traffic-accident-dashcam-footage-evidence-admissibility-police-submit.md',
  ],
  'ko': [
    '1785-taiwan-supplementary-health-premium-bonus-dividend-rate-korean-employee-employer-withhold.md',
  ],
  'vi': [
    '1784-taiwan-vietnamese-engineer-semiconductor-factory-contract-nda-transfer-technology-risk.md',
  ],
  'zh-hant': [
    '1780-taiwan-lease-fire-electricity-failure-repair-duty-landlord-rent-reduction-tenant.md',
    '1781-taiwan-debt-statute-of-limitations-interrupt-acknowledgment-partial-payment-reset.md',
    '1787-taiwan-dividend-reinvestment-etf-income-tax-reporting-resident-foreigner.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_F1: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1789-taiwan-foreign-worker-termination-without-cause-wrongful-dismissal-remedies-reinstatement.md',
  ],
  'ko': [
    '1792-taiwan-resident-foreigner-korean-pension-income-reporting-retiree-taiwan-tax.md',
  ],
  'zh-hant': [
    '1793-taiwan-marriage-void-fake-marriage-foreign-spouse-criminal-liability-fine.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_G1: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1797-taiwan-traffic-accident-medical-bills-advance-hospital-insurance-claim-reimbursement-foreigner.md',
    '1801-taiwan-arrest-foreign-national-consular-notification-lawyer-interpreter-rights-24-hours.md',
    '1802-taiwan-employee-stock-options-restricted-shares-foreign-hire-taxation-and-vesting.md',
  ],
  'fr': [
    '1798-taiwan-french-brand-counterfeit-goods-customs-protection-taiwan-recordation.md',
  ],
  'vi': [
    '1805-taiwan-vietnamese-worker-dependent-deduction-family-overseas-proof-documents-tax-return.md',
  ],
  'zh-hant': [
    '1800-taiwan-securities-day-trading-tax-and-fee-resident-foreigner-calculation.md',
    '1803-taiwan-foreign-company-branch-profit-remittance-withholding-head-office.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_H1: Readonly<Record<string, readonly string[]>> = {
  'vi': [
    '1806-taiwan-vietnamese-wife-divorce-custody-children-stay-in-taiwan-right-to-remain.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_I1: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1812-taiwan-foreign-investor-approval-threshold-inward-investment-restricted-sectors.md',
    '1817-taiwan-visa-exemption-90-days-us-citizen-business-activity-allowed-prohibited.md',
    '1837-taiwan-permanent-residency-vs-naturalization-us-citizen-rights-and-tradeoffs.md',
  ],
  'es': [
    '1839-taiwan-spanish-heir-inheritance-taiwan-bank-account-foreign-heirs-process-documents.md',
    '1840-taiwan-latin-american-tenant-short-term-rental-airbnb-minshuku-legal-registration-landlord.md',
  ],
  'fr': [
    '1834-taiwan-french-resident-crypto-gains-tax-reporting-income-classification-taiwan.md',
  ],
  'ko': [
    '1816-taiwan-subsidiary-expat-salary-expense-recognition-withholding-korean-parent-borne-cost.md',
  ],
  'vi': [
    '1813-taiwan-vietnamese-worker-crypto-investment-scam-recover-funds-police-report-bank.md',
    '1820-taiwan-vietnamese-renter-room-deposit-landlord-electricity-bill-overcharge-complain.md',
    '1829-taiwan-vietnamese-spouse-inheritance-taiwanese-husband-death-property-rights-residence.md',
    '1831-taiwan-vietnamese-worker-loan-sharking-interest-rate-cap-illegal-usury-recover.md',
  ],
  'zh-hant': [
    '1808-taiwan-notarized-lease-compulsory-enforcement-landlord-tenant-eviction-simplified.md',
    '1809-taiwan-subcontract-payment-delay-contractor-owner-direct-claim-construction-contract.md',
    '1822-taiwan-traffic-accident-negligent-injury-criminal-complaint-probation-deferred-prosecution.md',
    '1826-taiwan-employer-forced-resignation-voluntary-resignation-form-signed-revoke.md',
    '1832-taiwan-traffic-accident-loss-of-earning-capacity-claim-future-income-calculation.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_J1: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1847-taiwan-arc-expired-before-renewal-grace-period-fine-reentry-foreign-resident.md',
  ],
  'es': [
    '1850-taiwan-spanish-exporter-unpaid-invoice-taiwanese-buyer-letter-of-credit-collection.md',
    '1886-taiwan-spanish-company-distributor-agreement-exclusive-territory-termination.md',
  ],
  'fr': [
    '1858-taiwan-french-brand-distributor-trademark-license-termination-stock-return.md',
  ],
  'ko': [
    '1848-taiwan-visitation-rights-enforcement-child-refuses-after-divorce-korean-parent.md',
    '1871-taiwan-roommate-dispute-co-tenant-leaves-lease-joint-liability-rent-shortfall.md',
  ],
  'th': [
    '1857-taiwan-thai-worker-rent-room-eviction-notice-landlord-sudden-termination-rights.md',
  ],
  'vi': [
    '1842-taiwan-traffic-accident-vietnamese-worker-company-motorcycle-employer-liability.md',
    '1870-taiwan-vietnamese-spouse-citizenship-naturalization-arc-permanent-residence-steps.md',
    '1875-taiwan-vietnamese-worker-employer-terminate-contract-early-return-home-airfare-severance.md',
    '1876-taiwan-vietnamese-worker-runaway-report-employer-wrongly-reported-arc-revoked-appeal.md',
    '1883-taiwan-vietnamese-online-scam-victim-chat-group-investment-police-report-evidence-save.md',
  ],
  'zh-hant': [
    '1853-taiwan-fraud-account-lending-cashier-account-criminal-liability-foreigners-warning.md',
    '1855-taiwan-foreign-spouse-citizenship-naturalization-requirements-language-income.md',
    '1856-taiwan-custody-modification-change-of-circumstances-court-review-after-divorce.md',
    '1860-taiwan-company-name-reservation-rejection-similar-name-foreign-founder.md',
    '1863-taiwan-alien-residence-certificate-cancel-employer-reporting-workers-arc-cancellation.md',
    '1867-taiwan-foreign-investor-approval-change-registration-chairman-representative.md',
    '1868-taiwan-minor-offense-theft-return-property-settlement-prosecutor-deferred-prosecution.md',
  ],
};

/** Native-locale columns drafted with web Gemini (Neon), published 2026-12-02. */
export const GEM_COLUMN_FILES_20261202_K1: Readonly<Record<string, readonly string[]>> = {
  'ar': [
    '1864-taiwan-arab-student-apartment-lease-deposit-contract-english-version-ensure.md',
    '1865-taiwan-middle-east-buyer-taiwan-supplier-defective-goods-warranty-claim-international-sale.md',
    '1892-taiwan-gulf-investor-halal-food-company-registration-foreign-ownership-requirements.md',
  ],
  'es': [
    '1882-taiwan-latin-american-investor-first-company-setup-registered-agent-requirements.md',
    '1887-taiwan-latin-american-tourist-police-detention-foreigner-rights-consulate-lawyer.md',
  ],
  'fil': [
    '1888-taiwan-filipino-worker-contract-substitution-agency-fee-excess-complaint-labor-bureau.md',
    '1896-taiwan-filipino-worker-online-gambling-debt-lending-charges-police-warning.md',
  ],
  'fr': [
    '1890-taiwan-french-tourist-accident-injury-criminal-complaint-negligent-injury-settlement.md',
  ],
  'hi': [
    '1811-taiwan-indian-designer-brand-design-copyright-taiwan-registration-protection-guidance.md',
    '1897-taiwan-indian-startup-subsidiary-vs-branch-it-services-setup-guidance.md',
  ],
  'id': [
    '1880-taiwan-indonesian-worker-domestic-caregiver-rest-day-overtime-wages-rights.md',
  ],
  'ms': [
    '1866-taiwan-traffic-accident-malaysian-student-scooter-fault-claim-compulsory-insurance.md',
    '1894-taiwan-malaysian-restaurant-worker-overtime-rest-day-weekly-day-off-labor-rights.md',
    '1899-taiwan-malaysian-founder-company-director-resident-requirement-bank-opening.md',
  ],
  'zh-hant': [
    '1885-taiwan-foreigner-residence-application-health-check-items-deadline-hospital.md',
  ],
};

/** Market columns for Hong Kong (zh-hant), Singapore (en), Malaysia (ms) and Vietnam (vi) readers published 2026-11-23 (cols-1123-asia: Hong Kong residents' settlement, Hong Kong companies and mainland-capital review, Hong Kong judgments and awards; the 2027 Taiwan-Singapore tax agreement, short contract-performance trips, assigned employees' salary tax; Malaysian graduates' points-based work permits, Malaysian-Taiwanese marriage registration, fraud cash-collector arrests; Vietnamese spouses' naturalization, absconded migrant workers' voluntary surrender, underground remittance). */
export const ASIA_MARKET_COLUMN_FILES_20261123: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1399-singapore-taiwan-tax-agreement-2027-dividends-interest-royalties-service-pe.md',
    '1400-singapore-engineers-short-term-contract-work-taiwan-work-permit-30-90-days.md',
    '1401-singapore-employee-assigned-taiwan-salary-tax-183-days-new-agreement.md',
  ],
  'ms': [
    '1402-malaysian-graduate-taiwan-work-permit-70-points-post-study-stay.md',
    '1403-malaysian-taiwanese-marriage-registration-documents-residence.md',
    '1404-malaysian-arrested-taiwan-fraud-cash-collector-detention-sentence.md',
  ],
  'vi': [
    '1405-vietnamese-spouse-taiwan-naturalization-three-years-renounce-nationality.md',
    '1406-taiwan-absconded-migrant-worker-voluntary-surrender-fine-reentry-ban.md',
    '1407-taiwan-underground-remittance-vietnam-banking-act-licensed-channels.md',
  ],
  'zh-hant': [
    '1396-taiwan-hong-kong-resident-settlement-household-registration-residence-period.md',
    '1397-hong-kong-company-taiwan-investment-mainland-capital-thirty-percent-control.md',
    '1398-hong-kong-court-judgment-arbitral-award-recognition-enforcement-taiwan.md',
  ],
};

/** Locale-specific expansion columns published 2026-11-23 (cols-1119: foreign default judgments, crypto account takeover, direct claims against liability insurers, migrant workers sent to other sites, transfer orders, child household registration, nominee brokerage accounts, spouse insider trading, leaving Taiwan after an injury crash, investment-scam introducers; cols-1123: settlement defaults, civil litigation costs, director removal, privacy, residence appeals, merger appraisal). */
export const COLS_EXPANSION_FILES_20261123: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1381-taiwan-crypto-exchange-account-takeover-unauthorized-withdrawal-liability.md',
    '1387-taiwan-insider-trading-spouse-tipped-before-earnings-announcement.md',
    '1388-taiwan-injury-crash-stayed-at-scene-leaving-taiwan-flight.md',
    '1391-taiwan-civil-lawsuit-loser-pays-lawyer-fees-court-costs.md',
  ],
  'fr': [
    '1382-taiwan-traffic-accident-direct-claim-against-liability-insurer.md',
    '1394-taiwan-spouse-arc-extension-refused-30-day-appeal-stay.md',
  ],
  'ja': [
    '1384-taiwan-job-transfer-order-kaohsiung-refusal-resignation-severance.md',
    '1389-taiwan-investment-scam-introducer-commission-liability-friends.md',
    '1392-taiwan-subsidiary-director-refuses-resign-removal-damages.md',
  ],
  'ko': [
    '1385-taiwan-sole-custody-child-household-registration-move-other-parent.md',
    '1386-taiwan-stocks-bought-in-friends-brokerage-account-return-claim.md',
    '1393-taiwan-filming-people-privacy-sexual-image-criminal-boundary.md',
    '1395-taiwan-merger-dissenting-minority-shareholder-appraisal-rights.md',
  ],
  'vi': [
    '1383-taiwan-migrant-worker-sent-to-another-factory-company-work-permit.md',
  ],
  'zh-hant': [
    '1380-taiwan-foreign-default-judgment-enforcement-defendant-service-defense.md',
    '1390-taiwan-stock-settlement-default-liquidated-damages-criminal-liability.md',
  ],
};

/** Locale-specific expansion columns published 2026-11-18 (ent-1118: first zh-hant entertainment-law column; cols-1118: crypto wages, structured notes, short-swing profit, underground remittance, rooftop additions, nonresident rental tax, stepchild ARC, subsidiary embezzlement, emergency-room deposits, gym cancellation). */
export const COLS_EXPANSION_FILES_20261118: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1369-taiwan-employer-pays-salary-in-usdt-wage-rules-tax.md',
    '1371-taiwan-short-swing-profit-six-months-disgorgement-officer.md',
    '1375-taiwan-stepchild-arc-without-adoption-foreign-parent-remarriage.md',
  ],
  'es': [
    '1378-taiwan-gym-membership-early-termination-fee-refund.md',
  ],
  'ja': [
    '1370-taiwan-bank-structured-note-loss-suitability-explanation-claim.md',
    '1374-taiwan-nonresident-landlord-rental-income-tax-japan-owner.md',
  ],
  'ko': [
    '1372-taiwan-underground-money-changer-remittance-korea-loss-liability.md',
    '1373-taiwan-resale-home-unregistered-rooftop-addition-rescission.md',
    '1376-taiwan-subsidiary-accountant-embezzlement-complaint-provisional-attachment.md',
  ],
  'vi': [
    '1377-taiwan-emergency-room-deposit-before-treatment-refusal.md',
  ],
  'zh-hant': [
    '1379-korean-actor-drunk-driving-drinking-after-crash-taiwan-law.md',
  ],
};

/** Locale-specific expansion columns published 2026-11-17 (cols-1117: foreign judgments, company, contracts, gift tax, visas, investor protection, medical consent, criminal procedure, plus 1339-ja and 1344-vi held from cols-1111; cols-1117b: cross-border divorce and acknowledgment, labor, gold card, lawyer fees, guarantees and receivables, crypto recovery, rental scooter damage). */
export const COLS_EXPANSION_FILES_20261117: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1349-taiwan-us-judgment-oem-factory-return-molds-tooling.md',
    '1353-taiwan-digital-nomad-visa-taiwan-client-work.md',
    '1355-taiwan-surgery-consent-form-chinese-informed-consent-explanation.md',
    '1361-taiwan-cram-school-teacher-one-year-contract-non-renewal-severance.md',
    '1363-taiwan-gold-card-work-outside-approved-field.md',
    '1367-taiwan-usdt-sent-to-wrong-exchange-account-recovery.md',
  ],
  'es': [
    '1357-taiwan-dismissed-manager-company-seals-bank-token-return.md',
    '1368-taiwan-rental-scooter-accident-repair-loss-of-use-claim.md',
  ],
  'fr': [
    '1358-taiwan-contract-company-seal-signer-without-authority-binding.md',
  ],
  'ja': [
    '1339-taiwan-futures-forced-liquidation-negative-balance-claim.md',
    '1350-taiwan-subsidiary-shareholders-meeting-notice-missing-resolution-revocation.md',
    '1354-taiwan-securities-broker-insolvency-investor-protection-fund.md',
    '1360-taiwanese-father-acknowledgment-child-support-lawsuit-japanese-mother.md',
    '1362-taiwan-work-injury-treatment-period-dismissal-prohibited.md',
    '1365-taiwan-parent-company-guarantee-subsidiary-debt-company-act.md',
  ],
  'ko': [
    '1351-taiwan-purchase-order-vs-quotation-conflicting-terms-contract.md',
    '1352-taiwan-gift-tax-exemption-2027-increase-gift-timing.md',
    '1356-taiwan-police-phone-unlock-consent-search.md',
    '1359-taiwan-korean-couple-divorce-taiwan-court-jurisdiction-korean-law.md',
    '1364-taiwan-lawyer-contingency-fee-settlement-early-termination.md',
    '1366-taiwan-debtor-company-new-company-owner-liability-veil-piercing.md',
  ],
  'vi': [
    '1344-taiwan-employer-withholds-wages-deposit-migrant-worker.md',
  ],
};

/** Locale-specific expansion columns published 2026-11-11 (cols-1111: investment, crypto, labor, family). */
export const COLS_EXPANSION_FILES_20261111: Readonly<Record<string, readonly string[]>> = {
  'en': [
    '1341-taiwan-crypto-custodian-shutdown-virtual-asset-act-not-in-force.md',
    '1345-taiwan-prenup-marital-property-agreement-court-registration.md',
  ],
  'ja': [
    '1346-taiwan-broker-us-stocks-corporate-action-notice-missed.md',
  ],
  'ko': [
    '1338-taiwan-resident-us-korean-stocks-overseas-income-basic-tax.md',
    '1343-taiwan-employee-quits-without-notice-final-pay-deductions.md',
  ],
  'vi': [
    '1340-taiwan-usdt-p2p-seller-bank-account-frozen-money-laundering.md',
  ],
  'zh-hant': [
    '1342-taiwan-guaranteed-monthly-return-illegal-deposit-taking-recovery.md',
  ],
};

/** Traffic judgment columns published 2026-11-11 (T14 pedestrian defendant, T15 delayed-death causation). */
export const TRAFFIC_JUDGMENT_COLUMN_FILES_20261111 = {
  ko: ['1347-taiwan-pedestrian-defendant-negligent-injury-accident.md', '1348-taiwan-traffic-accident-delayed-death-causation-negligent-homicide.md'],
  'zh-hant': ['1347-taiwan-pedestrian-defendant-negligent-injury-accident.md', '1348-taiwan-traffic-accident-delayed-death-causation-negligent-homicide.md'],
  en: ['1347-taiwan-pedestrian-defendant-negligent-injury-accident.md', '1348-taiwan-traffic-accident-delayed-death-causation-negligent-homicide.md'],
} as const;

/** Locale-specific columns published 2026-11-10 that sit outside JA_GAP_COLUMN_FILES_20261110. */
export const COLS_GAP_FILES_20261110: Readonly<Record<string, readonly string[]>> = {
  ko: ['1317-taiwan-employee-stock-award-tax-deferral-korean-engineers-2027.md'],
  en: ['1316-taiwan-engineer-employee-invention-ownership-chip-companies.md'],
  ja: ['1316-taiwan-engineer-employee-invention-ownership-chip-companies.md'],
} as const;

/** Japanese-only gap columns published 2026-11-10 (ja-1110: inheritance, criminal, tax, company). */
export const JA_GAP_COLUMN_FILES_20261110: Readonly<Record<string, readonly string[]>> = {
  ja: [
    '1331-taiwan-will-excludes-japanese-spouse-reserved-share.md',
    '1332-taiwan-estate-division-heirs-in-taiwan-and-japan.md',
    '1333-taiwanese-father-unmarried-child-acknowledgment-inheritance.md',
    '1334-taiwan-line-facebook-group-insult-defamation-complaint.md',
    '1335-taiwan-traffic-accident-leaving-scene-hit-and-run.md',
    '1336-taiwan-parent-gift-tax-child-living-in-japan.md',
    '1337-taiwan-limited-company-japanese-partner-exit-capital-transfer.md',
  ],
};

/** Reviewed backlog published on 2026-11-05; translations can have later dates than their originals. */
export const BACKLOG_COLUMN_FILES_20261105: Readonly<Record<string, readonly string[]>> = {
  "en": [
    "1063-taiwan-telemedicine-foreign-residents-prescription-nhi.md",
    "998-taiwan-overseas-fraud-foreign-judgment-reprosecution.md",
    "1069-school-bullying-investigation.md"
  ],
  "ja": [
    "1001-taiwan-chip-bill-export-control-china.md",
    "1005-taiwan-missing-tourist-tour-insurance.md",
    "1063-taiwan-telemedicine-foreign-residents-prescription-nhi.md",
    "1068-e-cigarette-heated-tobacco.md"
  ],
  "ko": [
    "1001-taiwan-chip-bill-export-control-china.md",
    "1005-taiwan-missing-tourist-tour-insurance.md",
    "1063-taiwan-telemedicine-foreign-residents-prescription-nhi.md",
    "1067-tenant-fire-gross-negligence.md",
    "1072-landlocked-parcel-right-of-way.md"
  ],
  "vi": [
    "1066-taiwan-foreign-household-helper-caregiver-hiring-employer-duties-dependents.md",
    "1071-rental-sublet-management-license.md"
  ],
  "zh-hant": [
    "1001-taiwan-chip-bill-export-control-china.md",
    "1002-taiwan-hong-kong-parole-residence-dependent.md",
    "1005-taiwan-missing-tourist-tour-insurance.md",
    "1063-taiwan-telemedicine-foreign-residents-prescription-nhi.md",
    "997-taiwan-drug-driving-vehicle-owner-passenger-confiscation.md",
    "998-taiwan-overseas-fraud-foreign-judgment-reprosecution.md",
    "1070-home-childcare-registration.md"
  ]
};

/** Expert columns (ko/zh-hant/ja/en) published 2026-11-03 (cols-a). */
export const EXPERT_COLUMN_FILES_20261103 = {
  ko: [
    '981-taiwan-same-sex-marriage-foreign-partner-registration.md',
    '982-taiwan-dog-bite-owner-liability-civil-code-190.md',
    '983-taiwan-home-renovation-contract-delay-defects-extra-cost.md',
    '984-taiwan-probation-period-dismissal-notice-severance.md',
    '985-taiwan-neighbor-noise-apartment-police-civil-claim.md',
    '986-taiwan-commuting-accident-occupational-injury-insurance.md',
    '987-taiwan-photo-posted-without-consent-portrait-right-privacy.md',
    '988-taiwan-business-partnership-contract-profit-exit-joint-liability.md',
    '989-taiwan-bringing-dog-cat-import-quarantine-rabies.md',
    '990-taiwan-landlord-enters-rental-changes-lock-tenant-rights.md',
    '991-taiwan-nhi-dependents-foreign-employee-family-six-months.md',
    '992-taiwan-shop-lease-end-restoration-improvement-costs-transfer.md',
    '993-taiwan-real-estate-agent-deposit-offer-commission-cap-liability.md',
    '994-taiwan-used-car-purchase-accident-flood-mileage-defect.md',
    '995-taiwan-wedding-photo-banquet-contract-cancellation-deposit.md',
    '1006-taiwan-stigmatized-property-death-in-house-disclosure-rescission.md',
    '1007-taiwan-neighbor-construction-damage-cracks-assessment-compensation.md',
    '1008-taiwan-moving-company-damaged-belongings-extra-charges-contract.md',
    '1009-taiwan-gift-voucher-store-closure-performance-guarantee-refund.md',
    '1010-taiwan-dry-cleaner-damaged-lost-clothing-compensation.md',
    '1016-taiwan-cram-school-language-course-withdrawal-refund.md',
    '1017-taiwan-preschool-daycare-child-injury-liability-records.md',
    '1018-taiwan-pet-shop-puppy-kitten-sick-after-purchase-refund.md',
    '1019-taiwan-neighbor-tree-branches-drainage-boundary-wall-civil-code.md',
    '1020-taiwan-cosmetic-clinic-procedure-side-effects-prepaid-package-refund.md',
    '1021-taiwan-postpartum-care-center-cancellation-refund-infection.md',
    '1023-taiwan-restaurant-food-poisoning-compensation-health-bureau-report.md',
    '1024-taiwan-apartment-parking-space-common-area-exclusive-use-dispute.md',
    '1022-taiwan-pre-need-funeral-contract-trust-refund-dispute.md',
    '1026-taiwan-amusement-park-water-park-injury-liability-insurance.md',
    '1027-taiwan-mountain-rescue-costs-permit-fines-hikers.md',
    '1028-taiwan-apartment-neighbor-secondhand-smoke-rules-remedies.md',
    '1029-taiwan-phone-laptop-repair-data-loss-damage-overcharge.md',
    '1030-taiwan-cross-border-counterfeit-purchase-customs-seizure.md',
    '1031-taiwan-broken-engagement-gifts-betrothal-money-return.md',
    '1032-taiwan-matchmaking-agency-contract-cancellation-refund.md',
    '1033-taiwan-hair-salon-perm-dye-damage-prepaid-card-refund.md',
    '1034-taiwan-hotel-minsu-theft-guest-injury-innkeeper-liability.md',
    '1035-taiwan-mobile-contract-early-termination-subsidy-fee-identity-misuse.md',
    '1036-taiwan-apartment-guard-desk-parcel-loss-security-company-liability.md',
    '1037-taiwan-shared-flat-roommates-sublet-deposit-utilities.md',
    '1038-taiwan-neighbor-cctv-camera-facing-home-privacy.md',
    '1039-taiwan-drone-flying-rules-registration-privacy-fines.md',
    '1040-taiwan-pet-grooming-boarding-injury-loss-liability.md',
    '1041-taiwan-consignment-shop-secondhand-luxury-unpaid-proceeds-loss.md',
    '1042-taiwan-postal-parcel-courier-lost-damaged-compensation-limits.md',
    '1044-taiwan-prize-draw-winner-not-paid-tax-withholding.md',
    '1045-taiwan-online-game-account-suspension-virtual-item-fraud.md',
    '1003-taiwan-high-skilled-naturalization-citizenship.md',
    '1004-taiwan-japanese-students-work-permit-graduation.md',
    '1064-taiwan-guide-assistance-dogs-public-access-refusal.md',
    '1065-taiwan-minor-travel-one-parent-relatives-group-consent-documents.md'
  ],
  'zh-hant': [
    '981-taiwan-same-sex-marriage-foreign-partner-registration.md',
    '982-taiwan-dog-bite-owner-liability-civil-code-190.md',
    '983-taiwan-home-renovation-contract-delay-defects-extra-cost.md',
    '984-taiwan-probation-period-dismissal-notice-severance.md',
    '985-taiwan-neighbor-noise-apartment-police-civil-claim.md',
    '986-taiwan-commuting-accident-occupational-injury-insurance.md',
    '987-taiwan-photo-posted-without-consent-portrait-right-privacy.md',
    '988-taiwan-business-partnership-contract-profit-exit-joint-liability.md',
    '989-taiwan-bringing-dog-cat-import-quarantine-rabies.md',
    '990-taiwan-landlord-enters-rental-changes-lock-tenant-rights.md',
    '991-taiwan-nhi-dependents-foreign-employee-family-six-months.md',
    '992-taiwan-shop-lease-end-restoration-improvement-costs-transfer.md',
    '993-taiwan-real-estate-agent-deposit-offer-commission-cap-liability.md',
    '994-taiwan-used-car-purchase-accident-flood-mileage-defect.md',
    '995-taiwan-wedding-photo-banquet-contract-cancellation-deposit.md',
    '1006-taiwan-stigmatized-property-death-in-house-disclosure-rescission.md',
    '1007-taiwan-neighbor-construction-damage-cracks-assessment-compensation.md',
    '1008-taiwan-moving-company-damaged-belongings-extra-charges-contract.md',
    '1009-taiwan-gift-voucher-store-closure-performance-guarantee-refund.md',
    '1010-taiwan-dry-cleaner-damaged-lost-clothing-compensation.md',
    '1016-taiwan-cram-school-language-course-withdrawal-refund.md',
    '1017-taiwan-preschool-daycare-child-injury-liability-records.md',
    '1018-taiwan-pet-shop-puppy-kitten-sick-after-purchase-refund.md',
    '1019-taiwan-neighbor-tree-branches-drainage-boundary-wall-civil-code.md',
    '1020-taiwan-cosmetic-clinic-procedure-side-effects-prepaid-package-refund.md',
    '1021-taiwan-postpartum-care-center-cancellation-refund-infection.md',
    '1023-taiwan-restaurant-food-poisoning-compensation-health-bureau-report.md',
    '1024-taiwan-apartment-parking-space-common-area-exclusive-use-dispute.md',
    '1022-taiwan-pre-need-funeral-contract-trust-refund-dispute.md',
    '1026-taiwan-amusement-park-water-park-injury-liability-insurance.md',
    '1027-taiwan-mountain-rescue-costs-permit-fines-hikers.md',
    '1028-taiwan-apartment-neighbor-secondhand-smoke-rules-remedies.md',
    '1029-taiwan-phone-laptop-repair-data-loss-damage-overcharge.md',
    '1030-taiwan-cross-border-counterfeit-purchase-customs-seizure.md',
    '1031-taiwan-broken-engagement-gifts-betrothal-money-return.md',
    '1032-taiwan-matchmaking-agency-contract-cancellation-refund.md',
    '1033-taiwan-hair-salon-perm-dye-damage-prepaid-card-refund.md',
    '1034-taiwan-hotel-minsu-theft-guest-injury-innkeeper-liability.md',
    '1035-taiwan-mobile-contract-early-termination-subsidy-fee-identity-misuse.md',
    '1036-taiwan-apartment-guard-desk-parcel-loss-security-company-liability.md',
    '1037-taiwan-shared-flat-roommates-sublet-deposit-utilities.md',
    '1038-taiwan-neighbor-cctv-camera-facing-home-privacy.md',
    '1039-taiwan-drone-flying-rules-registration-privacy-fines.md',
    '1040-taiwan-pet-grooming-boarding-injury-loss-liability.md',
    '1041-taiwan-consignment-shop-secondhand-luxury-unpaid-proceeds-loss.md',
    '1042-taiwan-postal-parcel-courier-lost-damaged-compensation-limits.md',
    '1044-taiwan-prize-draw-winner-not-paid-tax-withholding.md',
    '1045-taiwan-online-game-account-suspension-virtual-item-fraud.md',
    '1004-taiwan-japanese-students-work-permit-graduation.md',
    '1061-taiwan-food-delivery-platform-restaurant-contract.md',
    '1064-taiwan-guide-assistance-dogs-public-access-refusal.md',
    '1065-taiwan-minor-travel-one-parent-relatives-group-consent-documents.md',
    '1066-taiwan-foreign-household-helper-caregiver-hiring-employer-duties-dependents.md'
  ],
  ja: [
    '981-taiwan-same-sex-marriage-foreign-partner-registration.md',
    '982-taiwan-dog-bite-owner-liability-civil-code-190.md',
    '983-taiwan-home-renovation-contract-delay-defects-extra-cost.md',
    '984-taiwan-probation-period-dismissal-notice-severance.md',
    '985-taiwan-neighbor-noise-apartment-police-civil-claim.md',
    '986-taiwan-commuting-accident-occupational-injury-insurance.md',
    '987-taiwan-photo-posted-without-consent-portrait-right-privacy.md',
    '988-taiwan-business-partnership-contract-profit-exit-joint-liability.md',
    '989-taiwan-bringing-dog-cat-import-quarantine-rabies.md',
    '990-taiwan-landlord-enters-rental-changes-lock-tenant-rights.md',
    '991-taiwan-nhi-dependents-foreign-employee-family-six-months.md',
    '992-taiwan-shop-lease-end-restoration-improvement-costs-transfer.md',
    '993-taiwan-real-estate-agent-deposit-offer-commission-cap-liability.md',
    '994-taiwan-used-car-purchase-accident-flood-mileage-defect.md',
    '995-taiwan-wedding-photo-banquet-contract-cancellation-deposit.md',
    '1006-taiwan-stigmatized-property-death-in-house-disclosure-rescission.md',
    '1007-taiwan-neighbor-construction-damage-cracks-assessment-compensation.md',
    '1008-taiwan-moving-company-damaged-belongings-extra-charges-contract.md',
    '1009-taiwan-gift-voucher-store-closure-performance-guarantee-refund.md',
    '1010-taiwan-dry-cleaner-damaged-lost-clothing-compensation.md',
    '1016-taiwan-cram-school-language-course-withdrawal-refund.md',
    '1017-taiwan-preschool-daycare-child-injury-liability-records.md',
    '1018-taiwan-pet-shop-puppy-kitten-sick-after-purchase-refund.md',
    '1019-taiwan-neighbor-tree-branches-drainage-boundary-wall-civil-code.md',
    '1020-taiwan-cosmetic-clinic-procedure-side-effects-prepaid-package-refund.md',
    '1021-taiwan-postpartum-care-center-cancellation-refund-infection.md',
    '1023-taiwan-restaurant-food-poisoning-compensation-health-bureau-report.md',
    '1024-taiwan-apartment-parking-space-common-area-exclusive-use-dispute.md',
    '1022-taiwan-pre-need-funeral-contract-trust-refund-dispute.md',
    '1026-taiwan-amusement-park-water-park-injury-liability-insurance.md',
    '1027-taiwan-mountain-rescue-costs-permit-fines-hikers.md',
    '1028-taiwan-apartment-neighbor-secondhand-smoke-rules-remedies.md',
    '1029-taiwan-phone-laptop-repair-data-loss-damage-overcharge.md',
    '1030-taiwan-cross-border-counterfeit-purchase-customs-seizure.md',
    '1031-taiwan-broken-engagement-gifts-betrothal-money-return.md',
    '1032-taiwan-matchmaking-agency-contract-cancellation-refund.md',
    '1033-taiwan-hair-salon-perm-dye-damage-prepaid-card-refund.md',
    '1034-taiwan-hotel-minsu-theft-guest-injury-innkeeper-liability.md',
    '1035-taiwan-mobile-contract-early-termination-subsidy-fee-identity-misuse.md',
    '1036-taiwan-apartment-guard-desk-parcel-loss-security-company-liability.md',
    '1037-taiwan-shared-flat-roommates-sublet-deposit-utilities.md',
    '1038-taiwan-neighbor-cctv-camera-facing-home-privacy.md',
    '1039-taiwan-drone-flying-rules-registration-privacy-fines.md',
    '1040-taiwan-pet-grooming-boarding-injury-loss-liability.md',
    '1041-taiwan-consignment-shop-secondhand-luxury-unpaid-proceeds-loss.md',
    '1042-taiwan-postal-parcel-courier-lost-damaged-compensation-limits.md',
    '1044-taiwan-prize-draw-winner-not-paid-tax-withholding.md',
    '1045-taiwan-online-game-account-suspension-virtual-item-fraud.md',
    '1003-taiwan-high-skilled-naturalization-citizenship.md',
    '1004-taiwan-japanese-students-work-permit-graduation.md',
    '1064-taiwan-guide-assistance-dogs-public-access-refusal.md',
    '1065-taiwan-minor-travel-one-parent-relatives-group-consent-documents.md'
  ],
  en: [
    '981-taiwan-same-sex-marriage-foreign-partner-registration.md',
    '982-taiwan-dog-bite-owner-liability-civil-code-190.md',
    '983-taiwan-home-renovation-contract-delay-defects-extra-cost.md',
    '984-taiwan-probation-period-dismissal-notice-severance.md',
    '985-taiwan-neighbor-noise-apartment-police-civil-claim.md',
    '986-taiwan-commuting-accident-occupational-injury-insurance.md',
    '987-taiwan-photo-posted-without-consent-portrait-right-privacy.md',
    '988-taiwan-business-partnership-contract-profit-exit-joint-liability.md',
    '989-taiwan-bringing-dog-cat-import-quarantine-rabies.md',
    '990-taiwan-landlord-enters-rental-changes-lock-tenant-rights.md',
    '991-taiwan-nhi-dependents-foreign-employee-family-six-months.md',
    '992-taiwan-shop-lease-end-restoration-improvement-costs-transfer.md',
    '993-taiwan-real-estate-agent-deposit-offer-commission-cap-liability.md',
    '994-taiwan-used-car-purchase-accident-flood-mileage-defect.md',
    '995-taiwan-wedding-photo-banquet-contract-cancellation-deposit.md',
    '1006-taiwan-stigmatized-property-death-in-house-disclosure-rescission.md',
    '1007-taiwan-neighbor-construction-damage-cracks-assessment-compensation.md',
    '1008-taiwan-moving-company-damaged-belongings-extra-charges-contract.md',
    '1009-taiwan-gift-voucher-store-closure-performance-guarantee-refund.md',
    '1010-taiwan-dry-cleaner-damaged-lost-clothing-compensation.md',
    '1016-taiwan-cram-school-language-course-withdrawal-refund.md',
    '1017-taiwan-preschool-daycare-child-injury-liability-records.md',
    '1018-taiwan-pet-shop-puppy-kitten-sick-after-purchase-refund.md',
    '1019-taiwan-neighbor-tree-branches-drainage-boundary-wall-civil-code.md',
    '1020-taiwan-cosmetic-clinic-procedure-side-effects-prepaid-package-refund.md',
    '1021-taiwan-postpartum-care-center-cancellation-refund-infection.md',
    '1023-taiwan-restaurant-food-poisoning-compensation-health-bureau-report.md',
    '1024-taiwan-apartment-parking-space-common-area-exclusive-use-dispute.md',
    '1022-taiwan-pre-need-funeral-contract-trust-refund-dispute.md',
    '1026-taiwan-amusement-park-water-park-injury-liability-insurance.md',
    '1027-taiwan-mountain-rescue-costs-permit-fines-hikers.md',
    '1028-taiwan-apartment-neighbor-secondhand-smoke-rules-remedies.md',
    '1029-taiwan-phone-laptop-repair-data-loss-damage-overcharge.md',
    '1030-taiwan-cross-border-counterfeit-purchase-customs-seizure.md',
    '1031-taiwan-broken-engagement-gifts-betrothal-money-return.md',
    '1032-taiwan-matchmaking-agency-contract-cancellation-refund.md',
    '1033-taiwan-hair-salon-perm-dye-damage-prepaid-card-refund.md',
    '1034-taiwan-hotel-minsu-theft-guest-injury-innkeeper-liability.md',
    '1035-taiwan-mobile-contract-early-termination-subsidy-fee-identity-misuse.md',
    '1036-taiwan-apartment-guard-desk-parcel-loss-security-company-liability.md',
    '1037-taiwan-shared-flat-roommates-sublet-deposit-utilities.md',
    '1038-taiwan-neighbor-cctv-camera-facing-home-privacy.md',
    '1039-taiwan-drone-flying-rules-registration-privacy-fines.md',
    '1040-taiwan-pet-grooming-boarding-injury-loss-liability.md',
    '1041-taiwan-consignment-shop-secondhand-luxury-unpaid-proceeds-loss.md',
    '1042-taiwan-postal-parcel-courier-lost-damaged-compensation-limits.md',
    '1044-taiwan-prize-draw-winner-not-paid-tax-withholding.md',
    '1045-taiwan-online-game-account-suspension-virtual-item-fraud.md',
    '1003-taiwan-high-skilled-naturalization-citizenship.md',
    '1062-taiwan-online-subscription-auto-renewal-digital-content.md',
    '1064-taiwan-guide-assistance-dogs-public-access-refusal.md',
    '1065-taiwan-minor-travel-one-parent-relatives-group-consent-documents.md',
    '1066-taiwan-foreign-household-helper-caregiver-hiring-employer-duties-dependents.md'
  ],
} as const;

/** Traffic judgment columns 1011–1015 published 2026-11-03 (cols-c, 4-digit numbers). */
export const TRAFFIC_JUDGMENT_COLUMN_FILES_20261103_B = {
  ko: ['1011-taiwan-minor-rider-parents-liability-insurance-lapse.md', '1012-taiwan-drunk-rider-death-fund-refund.md', '1013-taiwan-settlement-undisclosed-fund-refund.md', '1014-taiwan-private-settlement-claim-fund-limitation.md', '1015-taiwan-insurance-renewal-notice-backdating-denied.md'],
  'zh-hant': ['1011-taiwan-minor-rider-parents-liability-insurance-lapse.md', '1012-taiwan-drunk-rider-death-fund-refund.md', '1013-taiwan-settlement-undisclosed-fund-refund.md', '1014-taiwan-private-settlement-claim-fund-limitation.md', '1015-taiwan-insurance-renewal-notice-backdating-denied.md'],
  en: ['1011-taiwan-minor-rider-parents-liability-insurance-lapse.md', '1012-taiwan-drunk-rider-death-fund-refund.md', '1013-taiwan-settlement-undisclosed-fund-refund.md', '1014-taiwan-private-settlement-claim-fund-limitation.md', '1015-taiwan-insurance-renewal-notice-backdating-denied.md'],
} as const;

/** Native audience columns published 2026-10-15. */
export const COUNTRY_COLUMN_FILES_20261015 = {
  ko: [
    '610-taiwan-subsidiary-annual-shareholders-meeting-director-term.md', // cols-20261013-C2
  ],
  en: [
    '610-taiwan-subsidiary-annual-shareholders-meeting-director-term.md', // cols-20261013-C2
  ],
  ja: [
    '610-taiwan-subsidiary-annual-shareholders-meeting-director-term.md', // cols-20261013-C2
  ],
  'zh-hant': [
    '610-taiwan-subsidiary-annual-shareholders-meeting-director-term.md', // cols-20261013-C2
  ],
} as const;

/** Native audience columns published 2026-10-16. */
export const COUNTRY_COLUMN_FILES_20261016 = {
  ko: [
    '629-taiwan-notarized-fixed-term-lease-direct-enforcement.md', // cols-20261016-C3
    '630-taiwan-crypto-trading-mandate-accounting.md', // cols-20261016-C1
    '631-taiwan-property-transfer-claim-provisional-registration.md', // cols-20261016-C2
  ],
  en: [
    '629-taiwan-notarized-fixed-term-lease-direct-enforcement.md', // cols-20261016-C3
    '630-taiwan-crypto-trading-mandate-accounting.md', // cols-20261016-C1
    '631-taiwan-property-transfer-claim-provisional-registration.md', // cols-20261016-C2
  ],
  ja: [
    '629-taiwan-notarized-fixed-term-lease-direct-enforcement.md', // cols-20261016-C3
    '630-taiwan-crypto-trading-mandate-accounting.md', // cols-20261016-C1
    '631-taiwan-property-transfer-claim-provisional-registration.md', // cols-20261016-C2
  ],
  'zh-hant': [
    '629-taiwan-notarized-fixed-term-lease-direct-enforcement.md', // cols-20261016-C3
    '630-taiwan-crypto-trading-mandate-accounting.md', // cols-20261016-C1
    '631-taiwan-property-transfer-claim-provisional-registration.md', // cols-20261016-C2
  ],
} as const;

/** Native audience columns published 2026-10-18. */
export const COUNTRY_COLUMN_FILES_20261018 = {
  ko: [
    '632-taiwan-company-liquidation-creditor-claim-notice.md', // cols-20261016-C4
    '633-taiwan-subsidiary-board-video-proxy-written-vote.md', // cols-20261016-C5
    '634-taiwan-employee-resignation-notice-indefinite-contract.md', // cols-20261016-C6
    '635-taiwan-traffic-ticket-other-driver-notice.md', // cols-20261016-C7
    '636-taiwan-related-company-loan-permitted-conditions.md', // cols-20261016-C8
  ],
  en: [
    '632-taiwan-company-liquidation-creditor-claim-notice.md', // cols-20261016-C4
    '633-taiwan-subsidiary-board-video-proxy-written-vote.md', // cols-20261016-C5
    '634-taiwan-employee-resignation-notice-indefinite-contract.md', // cols-20261016-C6
    '635-taiwan-traffic-ticket-other-driver-notice.md', // cols-20261016-C7
    '636-taiwan-related-company-loan-permitted-conditions.md', // cols-20261016-C8
  ],
  ja: [
    '632-taiwan-company-liquidation-creditor-claim-notice.md', // cols-20261016-C4
    '633-taiwan-subsidiary-board-video-proxy-written-vote.md', // cols-20261016-C5
    '634-taiwan-employee-resignation-notice-indefinite-contract.md', // cols-20261016-C6
    '635-taiwan-traffic-ticket-other-driver-notice.md', // cols-20261016-C7
    '636-taiwan-related-company-loan-permitted-conditions.md', // cols-20261016-C8
  ],
  'zh-hant': [
    '632-taiwan-company-liquidation-creditor-claim-notice.md', // cols-20261016-C4
    '633-taiwan-subsidiary-board-video-proxy-written-vote.md', // cols-20261016-C5
    '634-taiwan-employee-resignation-notice-indefinite-contract.md', // cols-20261016-C6
    '635-taiwan-traffic-ticket-other-driver-notice.md', // cols-20261016-C7
    '636-taiwan-related-company-loan-permitted-conditions.md', // cols-20261016-C8
  ],
} as const;

/** Native audience columns published 2026-10-20. */
export const COUNTRY_COLUMN_FILES_20261020 = {
  ko: [
    '637-taiwan-work-permit-side-gig-other-employer.md', // cols-20261019-C3
    '638-taiwan-account-provider-scam-victim-civil-damages.md', // cols-20261019-C4
    '639-taiwan-rental-holding-deposit-dingjin.md', // cols-20261019-C1
    '640-taiwan-spouse-debt-family-living-expenses-joint-liability.md', // cols-20261019-C2
  ],
  en: [
    '637-taiwan-work-permit-side-gig-other-employer.md', // cols-20261019-C3
    '638-taiwan-account-provider-scam-victim-civil-damages.md', // cols-20261019-C4
    '639-taiwan-rental-holding-deposit-dingjin.md', // cols-20261019-C1
    '640-taiwan-spouse-debt-family-living-expenses-joint-liability.md', // cols-20261019-C2
  ],
  ja: [
    '637-taiwan-work-permit-side-gig-other-employer.md', // cols-20261019-C3
    '638-taiwan-account-provider-scam-victim-civil-damages.md', // cols-20261019-C4
    '639-taiwan-rental-holding-deposit-dingjin.md', // cols-20261019-C1
    '640-taiwan-spouse-debt-family-living-expenses-joint-liability.md', // cols-20261019-C2
  ],
  'zh-hant': [
    '637-taiwan-work-permit-side-gig-other-employer.md', // cols-20261019-C3
    '638-taiwan-account-provider-scam-victim-civil-damages.md', // cols-20261019-C4
    '639-taiwan-rental-holding-deposit-dingjin.md', // cols-20261019-C1
    '640-taiwan-spouse-debt-family-living-expenses-joint-liability.md', // cols-20261019-C2
  ],
} as const;

/** Native audience columns published 2026-10-22. */
export const COUNTRY_COLUMN_FILES_20261022 = {
  ko: [
    '642-taiwan-small-claims-appeal-from-abroad-deadline-violation-of-law.md', // ship-20261022-P-CIV
    '643-taiwan-parent-instructions-director-dissent-supervisor-stop-notice.md', // ship-20261022-P-CORP
    '644-taiwan-criminal-exit-ban-foreign-defendant-temporary-travel.md', // ship-20261022-P-CRIM
    '647-taiwan-crypto-exchange-account-fraud-control-warning-foreign-residents.md', // ship-20261022-G1
    '648-taiwan-securities-broker-employee-dispute-sfipc-mediation-foreign-investor.md', // ship-20261022-G2
    '649-taiwan-foreign-worker-change-employer-without-consent-separation-document.md', // ship-20261022-G3
    '650-taiwan-mixed-family-baby-surname-chinese-name-passport-home-registration.md', // ship-20261022-G4
    '651-taiwan-contract-penalty-clause-reduction-civil-code-252-2026-judgments.md', // ship-20261022-G5
    '652-taiwan-hospital-death-autopsy-request-complaint-medical-mediation.md', // ship-20261022-G6
  ],
  en: [
    '642-taiwan-small-claims-appeal-from-abroad-deadline-violation-of-law.md', // ship-20261022-P-CIV
    '643-taiwan-parent-instructions-director-dissent-supervisor-stop-notice.md', // ship-20261022-P-CORP
    '644-taiwan-criminal-exit-ban-foreign-defendant-temporary-travel.md', // ship-20261022-P-CRIM
    '647-taiwan-crypto-exchange-account-fraud-control-warning-foreign-residents.md', // ship-20261022-G1
    '648-taiwan-securities-broker-employee-dispute-sfipc-mediation-foreign-investor.md', // ship-20261022-G2
    '649-taiwan-foreign-worker-change-employer-without-consent-separation-document.md', // ship-20261022-G3
    '650-taiwan-mixed-family-baby-surname-chinese-name-passport-home-registration.md', // ship-20261022-G4
    '651-taiwan-contract-penalty-clause-reduction-civil-code-252-2026-judgments.md', // ship-20261022-G5
    '652-taiwan-hospital-death-autopsy-request-complaint-medical-mediation.md', // ship-20261022-G6
  ],
  ja: [
    '642-taiwan-small-claims-appeal-from-abroad-deadline-violation-of-law.md', // ship-20261022-P-CIV
    '643-taiwan-parent-instructions-director-dissent-supervisor-stop-notice.md', // ship-20261022-P-CORP
    '644-taiwan-criminal-exit-ban-foreign-defendant-temporary-travel.md', // ship-20261022-P-CRIM
    '647-taiwan-crypto-exchange-account-fraud-control-warning-foreign-residents.md', // ship-20261022-G1
    '648-taiwan-securities-broker-employee-dispute-sfipc-mediation-foreign-investor.md', // ship-20261022-G2
    '649-taiwan-foreign-worker-change-employer-without-consent-separation-document.md', // ship-20261022-G3
    '650-taiwan-mixed-family-baby-surname-chinese-name-passport-home-registration.md', // ship-20261022-G4
    '651-taiwan-contract-penalty-clause-reduction-civil-code-252-2026-judgments.md', // ship-20261022-G5
    '652-taiwan-hospital-death-autopsy-request-complaint-medical-mediation.md', // ship-20261022-G6
  ],
  'zh-hant': [
    '642-taiwan-small-claims-appeal-from-abroad-deadline-violation-of-law.md', // ship-20261022-P-CIV
    '643-taiwan-parent-instructions-director-dissent-supervisor-stop-notice.md', // ship-20261022-P-CORP
    '644-taiwan-criminal-exit-ban-foreign-defendant-temporary-travel.md', // ship-20261022-P-CRIM
    '647-taiwan-crypto-exchange-account-fraud-control-warning-foreign-residents.md', // ship-20261022-G1
    '648-taiwan-securities-broker-employee-dispute-sfipc-mediation-foreign-investor.md', // ship-20261022-G2
    '649-taiwan-foreign-worker-change-employer-without-consent-separation-document.md', // ship-20261022-G3
    '650-taiwan-mixed-family-baby-surname-chinese-name-passport-home-registration.md', // ship-20261022-G4
    '651-taiwan-contract-penalty-clause-reduction-civil-code-252-2026-judgments.md', // ship-20261022-G5
    '652-taiwan-hospital-death-autopsy-request-complaint-medical-mediation.md', // ship-20261022-G6
  ],
  es: [
    '642-taiwan-small-claims-appeal-from-abroad-deadline-violation-of-law.md', // ship-20261022-P-CIV
    '643-taiwan-parent-instructions-director-dissent-supervisor-stop-notice.md', // ship-20261022-P-CORP
    '644-taiwan-criminal-exit-ban-foreign-defendant-temporary-travel.md', // ship-20261022-P-CRIM
    '647-taiwan-crypto-exchange-account-fraud-control-warning-foreign-residents.md', // ship-20261022-G1
    '648-taiwan-securities-broker-employee-dispute-sfipc-mediation-foreign-investor.md', // ship-20261022-G2
    '649-taiwan-foreign-worker-change-employer-without-consent-separation-document.md', // ship-20261022-G3
    '650-taiwan-mixed-family-baby-surname-chinese-name-passport-home-registration.md', // ship-20261022-G4
    '651-taiwan-contract-penalty-clause-reduction-civil-code-252-2026-judgments.md', // ship-20261022-G5
    '652-taiwan-hospital-death-autopsy-request-complaint-medical-mediation.md', // ship-20261022-G6
    '656-taiwan-one-shareholder-limited-company-director.md', // esfr-20261022 COL-es-1
    '657-taiwan-spanish-document-legalization-taipei-office.md', // esfr-20261022 COL-es-3
    '658-taiwan-bail-local-surety-cash-deposit-family.md', // esfr-20261022 COL-es-2
  ],
  fr: [
    '653-taiwan-business-takeover-shares-or-assets-foreign-buyer.md', // esfr-20261022 COL-fr-1
    '654-taiwan-working-holiday-visa-work-insurance-tax.md', // esfr-20261022 COL-fr-3
    '655-taiwan-criminal-plea-bargaining-foreign-defendant.md', // esfr-20261022 COL-fr-2
  ],
} as const;

/** Native audience columns published 2026-10-23. */
export const COUNTRY_COLUMN_FILES_20261023 = {
  ar: [
    '699-uae-importer-taiwan-supplier-advance-refund.md', // nine-market-20261023
    '700-saudi-arbitral-award-taiwan-assets.md', // nine-market-20261023
    '701-uae-court-judgment-taiwan-enforcement.md', // nine-market-20261023
    '702-overseas-heir-taiwan-estate-nationality-documents.md', // nine-market-20261023
    '703-uae-resident-taiwan-counsel-arabic-documents.md', // nine-market-20261023
  ],
  de: [
    '679-taiwan-maschinenlieferung-fat-sat-schlusszahlung.md', // nine-market-20261023
    '680-taiwan-bauteile-maengelruege-pruefmuster.md', // nine-market-20261023
    '681-taiwan-lieferant-werkzeuge-pruefvorrichtungen-herausgabe.md', // nine-market-20261023
    '682-taiwan-gemeinsame-entwicklung-cad-geschaeftsgeheimnisse.md', // nine-market-20261023
    '683-deutsches-urteil-vermoegen-taiwan-vollstreckung.md', // nine-market-20261023
  ],
  es: [
    '689-spain-exporter-taiwan-unpaid-invoices.md', // nine-market-20261023
    '690-spain-buyer-taiwan-defective-goods-notice.md', // nine-market-20261023
    '691-spanish-judgment-taiwan-assets-enforcement.md', // nine-market-20261023
    '692-return-spain-unpaid-taiwan-wages.md', // nine-market-20261023
    '693-spain-resident-taiwan-divorce-property.md', // nine-market-20261023
    '662-taiwan-departure-income-tax-agent-article-72.md', // ship-20261023-G4
    '659-taiwan-visitor-commercial-activity-deportation-entry-ban.md', // ship-20261023-G1
    '660-taiwan-overseas-surrogacy-child-parentage-spouse-adoption-registration.md', // ship-20261023-G2
    '661-taiwan-ride-hailing-platform-dispatch-license-accident-liability.md', // ship-20261023-G3
    '663-taiwan-foreign-company-cyber-incident-personal-data-scope.md', // ship-20261023-G5
    '664-taiwan-strike-employer-damages-retaliation-mediation-arbitration.md', // ship-20261023-G6
  ],
  fr: [
    '674-france-exporter-taiwan-unpaid-invoices-credit-notes-returns.md', // nine-market-20261023
    '675-french-brand-taiwan-trademark-registered-distributor.md', // nine-market-20261023
    '676-french-supplier-taiwan-distributor-termination-stock-online-accounts.md', // nine-market-20261023
    '677-france-resident-heir-taiwan-bank-property-documents.md', // nine-market-20261023
    '678-french-employee-taiwan-unpaid-wages-employer-closure.md', // nine-market-20261023
  ],
  hi: [
    '669-indian-supplier-unpaid-taiwan-invoice.md', // nine-market-20261023
    '670-indian-buyer-taiwan-machinery-defect-notice.md', // nine-market-20261023
    '671-indian-engineer-taiwan-noncompete-compensation.md', // nine-market-20261023
    '672-indian-resident-taiwan-rental-deposit-handover.md', // nine-market-20261023
    '673-indian-importer-taiwan-supplier-bank-change-fraud.md', // nine-market-20261023
  ],
  id: [
    '664-indonesian-home-caregiver-unpaid-wages-taiwan.md', // nine-market-20261023
    '665-indonesian-worker-passport-broker-dispute-taiwan.md', // nine-market-20261023
    '666-indonesian-worker-bank-account-cash-job-police-taiwan.md', // nine-market-20261023
    '667-indonesian-factory-worker-injury-evidence-compensation-taiwan.md', // nine-market-20261023
    '668-indonesian-buyer-taiwan-machinery-defect-notice.md', // nine-market-20261023
  ],
  it: [
    '684-italian-exporter-taiwan-unpaid-installation-balance.md', // nine-market-20261023
    '685-italian-brand-taiwan-distributor-trademark-registration.md', // nine-market-20261023
    '686-taiwan-oem-molds-design-files-handover.md', // nine-market-20261023
    '687-italy-resident-heir-taiwan-inheritance-renunciation-debts.md', // nine-market-20261023
    '688-italian-business-visitor-taiwan-summons-interpreter-defense.md', // nine-market-20261023
  ],
  pt: [
    '694-portugal-exportador-acordo-prestacoes-taiwan.md', // nine-market-20261023
    '695-portugal-fornecedor-taiwan-alteracao-conta-fraude.md', // nine-market-20261023
    '696-portugal-sentenca-arbitral-bens-taiwan.md', // nine-market-20261023
    '697-portugal-mandatario-processo-civil-taiwan.md', // nine-market-20261023
    '698-portugal-fim-contrato-taiwan-salarios-em-falta.md', // nine-market-20261023
  ],
  th: [
    '659-thai-worker-taiwan-payslip-deductions-unpaid-salary.md', // nine-market-20261023
    '660-thai-worker-taiwan-factory-closure-wage-fund.md', // nine-market-20261023
    '661-thai-worker-taiwan-bank-account-police-notice.md', // nine-market-20261023
    '662-thai-return-home-taiwan-traffic-injury-records.md', // nine-market-20261023
    '663-thai-supplier-taiwan-buyer-unpaid-invoice.md', // nine-market-20261023
  ],
  'ko': [
    '659-taiwan-visitor-commercial-activity-deportation-entry-ban.md', // ship-20261023-G1
    '660-taiwan-overseas-surrogacy-child-parentage-spouse-adoption-registration.md', // ship-20261023-G2
    '661-taiwan-ride-hailing-platform-dispatch-license-accident-liability.md', // ship-20261023-G3
    '663-taiwan-foreign-company-cyber-incident-personal-data-scope.md', // ship-20261023-G5
    '664-taiwan-strike-employer-damages-retaliation-mediation-arbitration.md', // ship-20261023-G6
  ],
  'zh-hant': [
    '659-taiwan-visitor-commercial-activity-deportation-entry-ban.md', // ship-20261023-G1
    '660-taiwan-overseas-surrogacy-child-parentage-spouse-adoption-registration.md', // ship-20261023-G2
    '661-taiwan-ride-hailing-platform-dispatch-license-accident-liability.md', // ship-20261023-G3
    '663-taiwan-foreign-company-cyber-incident-personal-data-scope.md', // ship-20261023-G5
    '664-taiwan-strike-employer-damages-retaliation-mediation-arbitration.md', // ship-20261023-G6
  ],
  'ja': [
    '659-taiwan-visitor-commercial-activity-deportation-entry-ban.md', // ship-20261023-G1
    '660-taiwan-overseas-surrogacy-child-parentage-spouse-adoption-registration.md', // ship-20261023-G2
    '661-taiwan-ride-hailing-platform-dispatch-license-accident-liability.md', // ship-20261023-G3
    '663-taiwan-foreign-company-cyber-incident-personal-data-scope.md', // ship-20261023-G5
    '664-taiwan-strike-employer-damages-retaliation-mediation-arbitration.md', // ship-20261023-G6
  ],
  'en': [
    '659-taiwan-visitor-commercial-activity-deportation-entry-ban.md', // ship-20261023-G1
    '660-taiwan-overseas-surrogacy-child-parentage-spouse-adoption-registration.md', // ship-20261023-G2
    '661-taiwan-ride-hailing-platform-dispatch-license-accident-liability.md', // ship-20261023-G3
    '663-taiwan-foreign-company-cyber-incident-personal-data-scope.md', // ship-20261023-G5
    '664-taiwan-strike-employer-damages-retaliation-mediation-arbitration.md', // ship-20261023-G6
  ],
} as const;

const ARC_VISA_FILES_20261024 = [
  '704-taiwan-arc-first-application.md',
  '705-taiwan-visa-residence-work-study-family.md',
  '706-taiwan-arc-renewal-changes-reentry.md',
] as const;

/** ARC/visa procedure series, expanded to49 authored locales through October26. */
export const ARC_VISA_COLUMN_FILES_20261024: Partial<Record<string, readonly string[]>> = {
  ko: ARC_VISA_FILES_20261024,
  en: ARC_VISA_FILES_20261024,
  ja: ARC_VISA_FILES_20261024,
  vi: ARC_VISA_FILES_20261024,
  'zh-hant': ARC_VISA_FILES_20261024,
  th: ARC_VISA_FILES_20261024,
  id: ARC_VISA_FILES_20261024,
  hi: ARC_VISA_FILES_20261024,
  fr: ARC_VISA_FILES_20261024,
  de: ARC_VISA_FILES_20261024,
  it: ARC_VISA_FILES_20261024,
  es: ARC_VISA_FILES_20261024,
  pt: ARC_VISA_FILES_20261024,
  ar: ARC_VISA_FILES_20261024,
  'ru': ARC_VISA_FILES_20261024,
  'ms': ARC_VISA_FILES_20261024,
  'fil': ARC_VISA_FILES_20261024,
  'tr': ARC_VISA_FILES_20261024,
  'nl': ARC_VISA_FILES_20261024,
  'zh-hans': ARC_VISA_FILES_20261024,
  'sv': ARC_VISA_FILES_20261024,
  'da': ARC_VISA_FILES_20261024,
  'nb': ARC_VISA_FILES_20261024,
  'fi': ARC_VISA_FILES_20261024,
  'pl': ARC_VISA_FILES_20261024,
  'cs': ARC_VISA_FILES_20261024,
  'ro': ARC_VISA_FILES_20261024,
  'uk': ARC_VISA_FILES_20261024,
  'bg': ARC_VISA_FILES_20261024,
  'ca': ARC_VISA_FILES_20261024,
  'el': ARC_VISA_FILES_20261024,
  'hr': ARC_VISA_FILES_20261024,
  'hu': ARC_VISA_FILES_20261024,
  'is': ARC_VISA_FILES_20261024,
  'sk': ARC_VISA_FILES_20261024,
  'he': ARC_VISA_FILES_20261024,
  'bn': ARC_VISA_FILES_20261024,
  'ur': ARC_VISA_FILES_20261024,
  'fa': ARC_VISA_FILES_20261024,
  'my': ARC_VISA_FILES_20261024,
  'ta': ARC_VISA_FILES_20261024,
  'ne': ARC_VISA_FILES_20261024,
  'km': ARC_VISA_FILES_20261024,
  'mn': ARC_VISA_FILES_20261024,
  'sr': ARC_VISA_FILES_20261024,
  'sl': ARC_VISA_FILES_20261024,
  'lt': ARC_VISA_FILES_20261024,
  'lv': ARC_VISA_FILES_20261024,
  'et': ARC_VISA_FILES_20261024,
};

/** Native audience columns published 2026-10-24. */
export const COUNTRY_COLUMN_FILES_20261024 = {
  ja: [
    '711-taiwan-franchise-disclosure-japanese-restaurant-retail-chains.md', // ja-gap-20261024
    '712-taiwan-joint-venture-shareholders-agreement-deadlock-japanese.md', // ja-gap-20261024
    '713-japan-arbitral-award-recognition-enforcement-taiwan.md', // ja-gap-20261024
    '714-taiwan-government-procurement-japanese-companies-gpa-bid.md', // ja-gap-20261024
    '715-taiwan-cartel-investigation-fines-leniency-japanese-subsidiaries.md', // ja-gap-20261024
    '716-taiwan-overtime-pay-responsibility-system-japanese-managers.md', // ja-gap-20261024
    '717-taiwan-shtc-export-control-entity-list-japanese-subsidiaries.md', // ja-gap-20261024
    '718-taiwan-customer-reorganization-bankruptcy-japanese-supplier-claims.md', // ja-gap-20261024
    '719-taiwan-promissory-note-security-court-ruling-enforcement-japanese.md', // ja-gap-20261024
    '720-taiwan-supplement-health-food-advertising-rules-japanese-brands.md', // ja-gap-20261024
  ],
  fil: [
    '801-filipino-caregiver-taiwan-patient-died-transfer-employer.md', // world-columns-20261024
    '802-filipino-factory-worker-taiwan-overtime-deductions-broker-fee.md', // world-columns-20261024
    '803-filipino-worker-taiwan-reported-missing-overstay-surrender.md', // world-columns-20261024
  ],
  'zh-hans': [
    '804-mainland-chinese-heirs-taiwan-estate-cap-deadline.md', // world-columns-20261024
    '805-mainland-chinese-spouse-taiwan-residence-after-divorce.md', // world-columns-20261024
    '806-mainland-chinese-judgment-arbitral-award-taiwan-recognition.md', // world-columns-20261024
  ],
  ms: [
    '807-malaysian-student-taiwan-part-time-work-permit.md', // world-columns-20261024
    '808-malaysian-brand-taiwan-subsidiary-branch-first-shop.md', // world-columns-20261024
    '809-malaysian-rider-taiwan-scooter-accident-licence-insurance.md', // world-columns-20261024
  ],
  km: [
    '813-cambodian-spouse-marry-taiwanese-interview-list-registration.md', // world-columns-20261024
    '814-cambodian-wife-divorce-taiwanese-husband-arc-children.md', // world-columns-20261024
    '815-cambodian-widow-taiwanese-husband-death-inheritance-arc.md', // world-columns-20261024
  ],
  ne: [
    '819-nepali-student-taiwan-part-time-work-permit-20-hours.md', // world-columns-20261024
    '820-nepali-graduate-taiwan-stay-work-after-degree-points.md', // world-columns-20261024
    '821-nepali-student-taiwan-bank-account-easy-job-police.md', // world-columns-20261024
  ],
  bn: [
    '822-bangladeshi-garment-factory-taiwan-fabric-defect-notice.md', // world-columns-20261024
    '823-bangladeshi-student-taiwan-part-time-work-permit-20-hours.md', // world-columns-20261024
    '824-bangladeshi-importer-taiwan-supplier-new-bank-account-email.md', // world-columns-20261024
  ],
  ur: [
    '825-pakistani-exporter-unpaid-taiwan-buyer-invoice.md', // world-columns-20261024
    '826-pakistani-engineer-taiwan-work-permit-arc-family.md', // world-columns-20261024
    '827-pakistani-fiance-marry-taiwanese-national-interview.md', // world-columns-20261024
  ],
  fa: [
    '828-iranian-professional-taiwan-work-permit-visa-arc.md', // world-columns-20261024
    '829-iranian-buyer-taiwan-supplier-export-control-permit.md', // world-columns-20261024
    '830-iranian-spouse-marry-taiwanese-national-registration.md', // world-columns-20261024
  ],
  ta: [
    '831-tamil-engineer-taiwan-work-permit-family-residence.md', // world-columns-20261024
    '832-tamil-engineer-taiwan-job-ends-permit-arc-severance.md', // world-columns-20261024
    '833-tamil-manufacturer-taiwan-machine-defect-shipping-risk.md', // world-columns-20261024
  ],
  nl: [
    '834-dutch-company-taiwan-subsidiary-branch-office.md', // world-columns-20261024
    '835-dutch-employer-taiwan-first-hire-eor.md', // world-columns-20261024
    '836-dutch-working-holiday-taiwan-work-insurance-tax.md', // world-columns-20261024
  ],
  el: [
    '855-greek-shipowner-arbitral-award-taiwan-enforcement.md', // world-columns-20261024
    '856-greek-exporter-taiwan-unpaid-olive-oil-invoices.md', // world-columns-20261024
    '857-greek-professionals-taiwan-work-permit-residence.md', // world-columns-20261024
  ],
  he: [
    '858-israeli-tech-taiwan-source-code-trade-secrets.md', // world-columns-20261024
    '859-israeli-company-taiwan-subsidiary-branch-investment.md', // world-columns-20261024
    '860-israeli-professional-taiwan-work-permit-residence.md', // world-columns-20261024
  ],
  ru: [
    '864-russian-professional-taiwan-work-permit-residence.md', // world-columns-20261024
    '865-russian-buyer-taiwan-export-controls-end-user.md', // world-columns-20261024
    '866-russian-spouse-taiwan-divorce-child-residence.md', // world-columns-20261024
  ],
  pl: [
    '870-polish-company-taiwan-subsidiary-branch-office.md', // world-columns-20261024
    '871-polish-working-holiday-taiwan-six-month-work.md', // world-columns-20261024
    '872-polish-exporter-taiwan-unpaid-euro-invoices.md', // world-columns-20261024
  ],
  cs: [
    '873-czech-company-taiwan-subsidiary-branch-office.md', // world-columns-20261024
    '874-czech-working-holiday-taiwan-work-limits.md', // world-columns-20261024
    '875-czech-buyer-taiwan-defective-machine-claim.md', // world-columns-20261024
  ],
  lt: [
    '897-lithuanian-laser-company-taiwan-subsidiary-branch.md', // world-columns-20261024
    '898-lithuanian-engineer-taiwan-work-permit-residence.md', // world-columns-20261024
    '899-lithuanian-brand-taiwan-distributor-trademark-registration.md', // world-columns-20261024
  ],
  hu: [
    '879-hungarian-working-holiday-taiwan-employer-limit.md', // world-columns-20261024
    '880-hungarian-company-taiwan-subsidiary-branch-setup.md', // world-columns-20261024
    '881-hungarian-heir-taiwan-estate-deadlines-documents.md', // world-columns-20261024
  ],
  mn: [
    '816-mongolian-student-taiwan-part-time-work-permit-hours.md', // world-columns-20261024
    '817-mongolian-worker-taiwan-unpaid-overtime-wages-labor-mediation.md', // world-columns-20261024
    '818-mongolian-student-taiwan-scooter-accident-police-records-insurance.md', // world-columns-20261024
  ],
  my: [
    '810-myanmar-student-taiwan-part-time-work-permit-graduation.md', // world-columns-20261024
    '811-myanmar-resident-taiwan-bank-account-lending-police-warning.md', // world-columns-20261024
    '812-myanmar-spouse-taiwanese-marriage-interview-registration-visa.md', // world-columns-20261024
  ],
  sv: [
    '837-swedish-company-taiwan-subsidiary-branch-office.md', // world-columns-20261024
    '838-swedish-professional-taiwan-work-permit-residence.md', // world-columns-20261024
    '839-swedish-heir-taiwan-estate-deadlines-documents.md', // world-columns-20261024
  ],
  da: [
    '840-danish-company-taiwan-subsidiary-branch-project-office.md', // world-columns-20261024
    '841-danish-buyer-taiwan-wind-components-defect-notice.md', // world-columns-20261024
    '842-danish-engineer-taiwan-work-permit-family-residence.md', // world-columns-20261024
  ],
  tr: [
    '861-turkish-exporter-taiwan-unpaid-marble-invoices.md', // world-columns-20261024
    '862-turkish-importer-taiwan-machine-defect-notice.md', // world-columns-20261024
    '863-turkish-professionals-taiwan-work-permit-residence.md', // world-columns-20261024
  ],
  sk: [
    '876-slovak-working-holiday-taiwan-six-month-work-limit.md', // world-columns-20261024
    '877-slovak-exporter-taiwan-unpaid-invoice-recovery.md', // world-columns-20261024
    '878-slovak-business-taiwan-subsidiary-branch-office.md', // world-columns-20261024
  ],
  ro: [
    '882-romanian-exporter-taiwan-unpaid-panel-invoices.md', // world-columns-20261024
    '883-romanian-professional-taiwan-work-permit-residence.md', // world-columns-20261024
    '884-romanian-visitor-taiwan-traffic-injury-return-home.md', // world-columns-20261024
  ],
  bg: [
    '885-bulgarian-exporter-taiwan-unpaid-invoice.md', // world-columns-20261024
    '886-bulgarian-professional-taiwan-work-permit-residence.md', // world-columns-20261024
    '887-bulgarian-taiwanese-marriage-registration-residence.md', // world-columns-20261024
  ],
  hr: [
    '888-croatian-buyer-taiwan-defective-machine-evidence.md', // world-columns-20261024
    '889-croatian-professionals-taiwan-work-permit-residence.md', // world-columns-20261024
    '890-croatian-traveler-taiwan-accident-return-home.md', // world-columns-20261024
  ],
  fi: [
    '846-finnish-supplier-taiwan-distributor-exit-stock.md', // world-columns-20261024
    '847-finnish-professional-taiwan-work-permit-family.md', // world-columns-20261024
    '848-finnish-heir-taiwan-estate-renunciation-documents.md', // world-columns-20261024
  ],
  uk: [
    '867-ukrainian-professional-taiwan-work-permit-residence.md', // world-columns-20261024
    '868-ukrainian-taiwanese-marriage-documents-residence.md', // world-columns-20261024
    '869-ukrainian-oil-exporter-taiwan-unpaid-invoice.md', // world-columns-20261024
  ],
  nb: [
    '843-norwegian-seafood-exporter-taiwan-unpaid-invoices.md', // world-columns-20261024
    '844-norwegian-professional-taiwan-work-permit-residence.md', // world-columns-20261024
    '845-norwegian-traveller-taiwan-traffic-accident-return-home.md', // world-columns-20261024
  ],
  is: [
    '849-icelandic-professional-taiwan-work-permit-residence.md', // world-columns-20261024
    '850-icelandic-traveller-taiwan-accident-return-home.md', // world-columns-20261024
    '851-icelandic-exporter-taiwan-unpaid-shipment-invoice.md', // world-columns-20261024
  ],
  ca: [
    '852-catalan-brand-taiwan-trademark-distributor.md', // world-columns-20261024
    '853-catalan-professional-taiwan-work-permit-residence.md', // world-columns-20261024
    '854-catalan-taiwan-divorce-children-residence.md', // world-columns-20261024
  ],
  sr: [
    '891-serbian-professional-taiwan-work-permit-residence.md', // world-columns-20261024
    '892-serbian-fruit-exporter-taiwan-unpaid-invoices.md', // world-columns-20261024
    '893-serbian-resident-taiwan-police-summons-interpreter.md', // world-columns-20261024
  ],
  sl: [
    '894-slovenian-supplier-taiwan-distributor-exit-stock.md', // world-columns-20261024
    '895-slovenian-professional-taiwan-work-permit-residence.md', // world-columns-20261024
    '896-slovenian-heir-taiwan-estate-documents-deadlines.md', // world-columns-20261024
  ],
  lv: [
    '900-latvian-timber-exporter-taiwan-unpaid-invoices.md', // world-columns-20261024
    '901-latvian-professional-taiwan-work-permit-family.md', // world-columns-20261024
    '902-latvian-visitor-taiwan-traffic-injury-return-home.md', // world-columns-20261024
  ],
  et: [
    '903-estonian-company-taiwan-first-hire-eor.md', // world-columns-20261024
    '904-estonian-professional-taiwan-work-permit-residence.md', // world-columns-20261024
    '905-estonian-supplier-taiwan-unpaid-technology-invoices.md', // world-columns-20261024
  ],
} as const;

/** Four distinct case-led articles for each core market, published 2026-10-25. */
export const CASE_COLUMN_FILES_20261025 = {
  'ko': [
    '906-korean-publisher-exclusive-license-taiwan-complaint.md',
    '907-korean-brand-parallel-import-store-signs-taiwan.md',
    '908-korean-team-taiwan-after-hours-messages-overtime.md',
    '909-korean-traveler-taiwan-refund-claim-deadline.md',
  ],
  'ja': [
    '910-japanese-expat-allowances-bonuses-taiwan-judgment.md',
    '911-japan-taiwan-distributor-competing-products-judgment.md',
    '912-taiwan-oem-mold-return-inventory-claim-japan.md',
    '913-japanese-genuine-goods-taiwan-trademark-exhaustion.md',
  ],
  'en': [
    '914-taiwan-us-executive-share-bonus-payment-promise.md',
    '915-taiwan-public-contract-mediation-arbitration-same-claim.md',
    '916-taiwan-parent-company-pollution-liability-us-investor.md',
    '917-taiwan-film-license-corporate-party-us-declaration.md',
  ],
  'zh-hant': [
    '918-taiwan-presale-mortgage-notice-handover-judgment.md',
    '919-taiwan-workplace-bullying-investigation-hearing-judgment.md',
    '920-taiwan-apartment-ev-charger-common-area-judgment.md',
    '921-taiwan-online-game-coins-refund-judgment.md',
  ],
} as const;

const CASE_TRANSLATION_FILES_20261026 = [
  '915-taiwan-public-contract-mediation-arbitration-same-claim.md',
  '916-taiwan-parent-company-pollution-liability-us-investor.md',
  '918-taiwan-presale-mortgage-notice-handover-judgment.md',
  '919-taiwan-workplace-bullying-investigation-hearing-judgment.md',
  '920-taiwan-apartment-ev-charger-common-area-judgment.md',
  '921-taiwan-online-game-coins-refund-judgment.md',
] as const;

/** Reviewed translations published October26; their EN/ZH originals keep October25. */
export const CASE_TRANSLATION_COLUMN_FILES_20261026: Partial<Record<string, readonly string[]>> = {
  ko: CASE_TRANSLATION_FILES_20261026,
  ja: CASE_TRANSLATION_FILES_20261026,
  en: CASE_TRANSLATION_FILES_20261026.slice(2),
  'zh-hant': CASE_TRANSLATION_FILES_20261026.slice(0, 2),
  'zh-hans': CASE_TRANSLATION_FILES_20261026,
  vi: CASE_TRANSLATION_FILES_20261026,
  th: CASE_TRANSLATION_FILES_20261026,
  es: CASE_TRANSLATION_FILES_20261026,
  fr: CASE_TRANSLATION_FILES_20261026,
  de: CASE_TRANSLATION_FILES_20261026,
  it: CASE_TRANSLATION_FILES_20261026,
  ar: CASE_TRANSLATION_FILES_20261026,
  pt: CASE_TRANSLATION_FILES_20261026,
  hi: CASE_TRANSLATION_FILES_20261026,
  ms: CASE_TRANSLATION_FILES_20261026,
  ru: CASE_TRANSLATION_FILES_20261026,
  bg: CASE_TRANSLATION_FILES_20261026,
  bn: CASE_TRANSLATION_FILES_20261026,
  ca: CASE_TRANSLATION_FILES_20261026,
  da: CASE_TRANSLATION_FILES_20261026,
  el: CASE_TRANSLATION_FILES_20261026,
  et: CASE_TRANSLATION_FILES_20261026,
  fa: CASE_TRANSLATION_FILES_20261026,
  fi: CASE_TRANSLATION_FILES_20261026,
  hr: CASE_TRANSLATION_FILES_20261026,
  hu: CASE_TRANSLATION_FILES_20261026,
  is: CASE_TRANSLATION_FILES_20261026,
  km: CASE_TRANSLATION_FILES_20261026,
  lv: CASE_TRANSLATION_FILES_20261026,
  mn: CASE_TRANSLATION_FILES_20261026,
  nb: CASE_TRANSLATION_FILES_20261026,
  ne: CASE_TRANSLATION_FILES_20261026,
  pl: CASE_TRANSLATION_FILES_20261026,
  ro: CASE_TRANSLATION_FILES_20261026,
  sk: CASE_TRANSLATION_FILES_20261026,
  sl: CASE_TRANSLATION_FILES_20261026,
  sr: CASE_TRANSLATION_FILES_20261026,
  cs: CASE_TRANSLATION_FILES_20261026,
  my: CASE_TRANSLATION_FILES_20261026,
  sv: CASE_TRANSLATION_FILES_20261026,
  ta: CASE_TRANSLATION_FILES_20261026,
  tr: CASE_TRANSLATION_FILES_20261026,
  uk: CASE_TRANSLATION_FILES_20261026,
  ur: CASE_TRANSLATION_FILES_20261026,
  nl: CASE_TRANSLATION_FILES_20261026,
  lt: CASE_TRANSLATION_FILES_20261026,
  he: CASE_TRANSLATION_FILES_20261026,
  fil: CASE_TRANSLATION_FILES_20261026,
  id: CASE_TRANSLATION_FILES_20261026,
};

// These case locales already have ARC articles with later dates than the original ARC batch.
const CASE_LOCALE_ARC_PUBLICATION_DATES: Partial<Record<string, string>> = {
  'zh-hans': '2026-10-25',
  bg: '2026-10-26', bn: '2026-10-26', ca: '2026-10-26', da: '2026-10-25',
  el: '2026-10-26', et: '2026-10-26', fa: '2026-10-26',
  fi: '2026-10-25', hr: '2026-10-26', hu: '2026-10-26', is: '2026-10-26',
  km: '2026-10-26', lv: '2026-10-26', mn: '2026-10-26',
  nb: '2026-10-25', ne: '2026-10-26', pl: '2026-10-25', ro: '2026-10-25',
  sk: '2026-10-26', sl: '2026-10-26', sr: '2026-10-26',
  cs: '2026-10-25', my: '2026-10-26', sv: '2026-10-25', ta: '2026-10-26',
  tr: '2026-10-25', uk: '2026-10-25', ur: '2026-10-26', nl: '2026-10-25',
  lt: '2026-10-26', he: '2026-10-26', fil: '2026-10-25',
};

/** Country-specific market expansion, two original articles per selected locale. */
export const MARKET_EXPANSION_COLUMN_FILES_20261025 = {
  'vi': [
    '922-vietnamese-tenant-taiwan-deposit-handover-deductions.md',
    '923-vietnamese-graduate-taiwan-probation-pay-work-exemption.md',
  ],
  'id': [
    '924-indonesian-caregiver-taiwan-pregnancy-dismissal.md',
    '925-indonesian-caregiver-taiwan-work-outside-permit.md',
  ],
  'fil': [
    '926-filipino-worker-taiwan-injury-resignation-settlement.md',
    '927-filipino-worker-taiwan-loan-promissory-note-court-order.md',
  ],
  'hi': [
    '928-indian-minority-investor-taiwan-company-inspector.md',
    '929-indian-technical-service-fees-taiwan-tax-treaty.md',
  ],
  'ar': [
    '930-uae-taiwan-shipment-rerouting-hardship.md',
    '931-saudi-supplier-taiwan-distributor-resale-prices.md',
  ],
  'he': [
    '932-israel-taiwan-pph-patent-claims-window.md',
    '933-israeli-taiwan-joint-patent-license-consent.md',
  ],
  'nl': [
    '934-dutch-technicians-taiwan-installation-contract-work-permit.md',
    '935-dutch-machinery-taiwan-retention-title-registration.md',
  ],
  'fr': [
    '936-french-cosmetics-taiwan-pif-importer-handover.md',
    '937-french-wine-taiwan-online-orders-advertising.md',
  ],
  'pt': [
    '938-brazil-coffee-taiwan-border-reinspection.md',
    '939-brazil-organic-coffee-taiwan-label-certification.md',
  ],
  'pl': [
    '940-polish-importer-taiwan-invoice-bank-change-payment.md',
    '941-polish-brand-taiwan-consumer-injury-importer-recall.md',
  ],
  'cs': [
    '942-czech-supplier-taiwan-email-purchase-order-contract.md',
    '943-czech-exhibitor-taiwan-patent-disclosure-priority.md',
  ],
  'lt': [
    '944-lithuanian-laser-taiwan-evaluation-samples-test-data.md',
    '945-lithuanian-company-taiwan-firmware-copyright-source-code.md',
  ],
} as const;

/** Weekday expert columns published 2026-10-26, in source order. */
export const COUNTRY_COLUMN_FILES_20261026 = {
  'ko': [
    '947-taiwan-overseas-fx-broker-account-hacked-criminal-complaint-jurisdiction.md', // ship-20261026-G2
    '948-taiwan-police-prosecutor-interpreter-oath-challenge-foreign-suspect.md', // ship-20261026-G3
    '949-taiwan-national-park-filming-fine-administrative-appeal.md', // ship-20261026-G4
    '950-taiwan-estate-tax-listed-shares-closing-price-valuation.md', // ship-20261026-G5
    '951-taiwan-construction-subcontractor-fall-principal-contractor-liability.md', // ship-20261026-G6
  ],
  'zh-hant': [
    '947-taiwan-overseas-fx-broker-account-hacked-criminal-complaint-jurisdiction.md', // ship-20261026-G2
    '948-taiwan-police-prosecutor-interpreter-oath-challenge-foreign-suspect.md', // ship-20261026-G3
    '949-taiwan-national-park-filming-fine-administrative-appeal.md', // ship-20261026-G4
    '950-taiwan-estate-tax-listed-shares-closing-price-valuation.md', // ship-20261026-G5
    '951-taiwan-construction-subcontractor-fall-principal-contractor-liability.md', // ship-20261026-G6
  ],
  'ja': [
    '947-taiwan-overseas-fx-broker-account-hacked-criminal-complaint-jurisdiction.md', // ship-20261026-G2
    '948-taiwan-police-prosecutor-interpreter-oath-challenge-foreign-suspect.md', // ship-20261026-G3
    '949-taiwan-national-park-filming-fine-administrative-appeal.md', // ship-20261026-G4
    '950-taiwan-estate-tax-listed-shares-closing-price-valuation.md', // ship-20261026-G5
    '951-taiwan-construction-subcontractor-fall-principal-contractor-liability.md', // ship-20261026-G6
  ],
  'en': [
    '947-taiwan-overseas-fx-broker-account-hacked-criminal-complaint-jurisdiction.md', // ship-20261026-G2
    '948-taiwan-police-prosecutor-interpreter-oath-challenge-foreign-suspect.md', // ship-20261026-G3
    '949-taiwan-national-park-filming-fine-administrative-appeal.md', // ship-20261026-G4
    '950-taiwan-estate-tax-listed-shares-closing-price-valuation.md', // ship-20261026-G5
    '951-taiwan-construction-subcontractor-fall-principal-contractor-liability.md', // ship-20261026-G6
  ],
  'es': [
    '946-taiwan-crypto-tax-audit-letter-exchange-location-cost-basis.md', // ship-20261026-G1
    '947-taiwan-overseas-fx-broker-account-hacked-criminal-complaint-jurisdiction.md', // ship-20261026-G2
    '948-taiwan-police-prosecutor-interpreter-oath-challenge-foreign-suspect.md', // ship-20261026-G3
    '949-taiwan-national-park-filming-fine-administrative-appeal.md', // ship-20261026-G4
    '950-taiwan-estate-tax-listed-shares-closing-price-valuation.md', // ship-20261026-G5
    '951-taiwan-construction-subcontractor-fall-principal-contractor-liability.md', // ship-20261026-G6
  ],
} as const;

/** Weekday expert columns published 2026-10-27, in source order. */
export const COUNTRY_COLUMN_FILES_20261027 = {
  'ko': [
    '952-taiwan-employee-compensation-bonus-rsu-leaving-before-payout.md', // ship-20261027-G1
    '953-taiwan-foreign-freelancer-contractor-worker-status-work-permit.md', // ship-20261027-G2
    '954-taiwan-overseas-company-data-breach-notice-resident-damages-claim.md', // ship-20261027-G3
    '955-taiwan-mortgage-grace-period-end-debt-negotiation-auction-co-borrower.md', // ship-20261027-G4
    '956-taiwan-fake-trading-platform-withdrawal-fee-payouts-account-trace.md', // ship-20261027-G5
    '957-taiwan-china-partner-technology-licensing-trade-secret-permit.md', // ship-20261027-G6
  ],
  'zh-hant': [
    '952-taiwan-employee-compensation-bonus-rsu-leaving-before-payout.md', // ship-20261027-G1
    '953-taiwan-foreign-freelancer-contractor-worker-status-work-permit.md', // ship-20261027-G2
    '954-taiwan-overseas-company-data-breach-notice-resident-damages-claim.md', // ship-20261027-G3
    '955-taiwan-mortgage-grace-period-end-debt-negotiation-auction-co-borrower.md', // ship-20261027-G4
    '956-taiwan-fake-trading-platform-withdrawal-fee-payouts-account-trace.md', // ship-20261027-G5
    '957-taiwan-china-partner-technology-licensing-trade-secret-permit.md', // ship-20261027-G6
  ],
  'ja': [
    '952-taiwan-employee-compensation-bonus-rsu-leaving-before-payout.md', // ship-20261027-G1
    '953-taiwan-foreign-freelancer-contractor-worker-status-work-permit.md', // ship-20261027-G2
    '954-taiwan-overseas-company-data-breach-notice-resident-damages-claim.md', // ship-20261027-G3
    '955-taiwan-mortgage-grace-period-end-debt-negotiation-auction-co-borrower.md', // ship-20261027-G4
    '956-taiwan-fake-trading-platform-withdrawal-fee-payouts-account-trace.md', // ship-20261027-G5
    '957-taiwan-china-partner-technology-licensing-trade-secret-permit.md', // ship-20261027-G6
  ],
  'en': [
    '952-taiwan-employee-compensation-bonus-rsu-leaving-before-payout.md', // ship-20261027-G1
    '953-taiwan-foreign-freelancer-contractor-worker-status-work-permit.md', // ship-20261027-G2
    '954-taiwan-overseas-company-data-breach-notice-resident-damages-claim.md', // ship-20261027-G3
    '955-taiwan-mortgage-grace-period-end-debt-negotiation-auction-co-borrower.md', // ship-20261027-G4
    '956-taiwan-fake-trading-platform-withdrawal-fee-payouts-account-trace.md', // ship-20261027-G5
    '957-taiwan-china-partner-technology-licensing-trade-secret-permit.md', // ship-20261027-G6
  ],
  'es': [
    '952-taiwan-employee-compensation-bonus-rsu-leaving-before-payout.md', // ship-20261027-G1
    '953-taiwan-foreign-freelancer-contractor-worker-status-work-permit.md', // ship-20261027-G2
    '954-taiwan-overseas-company-data-breach-notice-resident-damages-claim.md', // ship-20261027-G3
    '955-taiwan-mortgage-grace-period-end-debt-negotiation-auction-co-borrower.md', // ship-20261027-G4
    '956-taiwan-fake-trading-platform-withdrawal-fee-payouts-account-trace.md', // ship-20261027-G5
    '957-taiwan-china-partner-technology-licensing-trade-secret-permit.md', // ship-20261027-G6
  ],
} as const;

/** Weekday expert columns published 2026-10-28, in source order. */
export const COUNTRY_COLUMN_FILES_20261028 = {
  'ko': [
    '958-taiwan-marketplace-seller-when-local-entity-business-tax-registration.md', // ship-20261028-G1
    '959-taiwan-spouse-life-insurance-insured-written-consent-beneficiary-revocation.md', // ship-20261028-G2
    '960-taiwan-futures-securities-broker-system-error-order-loss-claim.md', // ship-20261028-G3
    '961-taiwan-property-damage-crash-move-car-photos-repair-claim.md', // ship-20261028-G4
    '962-taiwan-nominee-company-director-laundering-resignation-registration.md', // ship-20261028-G5
    '963-taiwan-foreign-manager-overtime-exemption-150000-supervisor-rule.md', // ship-20261028-G6
  ],
  'zh-hant': [
    '958-taiwan-marketplace-seller-when-local-entity-business-tax-registration.md', // ship-20261028-G1
    '959-taiwan-spouse-life-insurance-insured-written-consent-beneficiary-revocation.md', // ship-20261028-G2
    '960-taiwan-futures-securities-broker-system-error-order-loss-claim.md', // ship-20261028-G3
    '961-taiwan-property-damage-crash-move-car-photos-repair-claim.md', // ship-20261028-G4
    '962-taiwan-nominee-company-director-laundering-resignation-registration.md', // ship-20261028-G5
    '963-taiwan-foreign-manager-overtime-exemption-150000-supervisor-rule.md', // ship-20261028-G6
  ],
  'ja': [
    '958-taiwan-marketplace-seller-when-local-entity-business-tax-registration.md', // ship-20261028-G1
    '959-taiwan-spouse-life-insurance-insured-written-consent-beneficiary-revocation.md', // ship-20261028-G2
    '960-taiwan-futures-securities-broker-system-error-order-loss-claim.md', // ship-20261028-G3
    '961-taiwan-property-damage-crash-move-car-photos-repair-claim.md', // ship-20261028-G4
    '962-taiwan-nominee-company-director-laundering-resignation-registration.md', // ship-20261028-G5
    '963-taiwan-foreign-manager-overtime-exemption-150000-supervisor-rule.md', // ship-20261028-G6
  ],
  'en': [
    '958-taiwan-marketplace-seller-when-local-entity-business-tax-registration.md', // ship-20261028-G1
    '959-taiwan-spouse-life-insurance-insured-written-consent-beneficiary-revocation.md', // ship-20261028-G2
    '960-taiwan-futures-securities-broker-system-error-order-loss-claim.md', // ship-20261028-G3
    '961-taiwan-property-damage-crash-move-car-photos-repair-claim.md', // ship-20261028-G4
    '962-taiwan-nominee-company-director-laundering-resignation-registration.md', // ship-20261028-G5
    '963-taiwan-foreign-manager-overtime-exemption-150000-supervisor-rule.md', // ship-20261028-G6
  ],
  'es': [
    '958-taiwan-marketplace-seller-when-local-entity-business-tax-registration.md', // ship-20261028-G1
    '959-taiwan-spouse-life-insurance-insured-written-consent-beneficiary-revocation.md', // ship-20261028-G2
    '960-taiwan-futures-securities-broker-system-error-order-loss-claim.md', // ship-20261028-G3
    '961-taiwan-property-damage-crash-move-car-photos-repair-claim.md', // ship-20261028-G4
    '962-taiwan-nominee-company-director-laundering-resignation-registration.md', // ship-20261028-G5
    '963-taiwan-foreign-manager-overtime-exemption-150000-supervisor-rule.md', // ship-20261028-G6
  ],
} as const;

/** Weekday expert columns published 2026-10-29, in source order. */
export const COUNTRY_COLUMN_FILES_20261029 = {
  'ko': [
    '964-taiwan-foreign-debt-lawsuit-without-foreign-judgment-governing-law.md', // ship-20261029-G2
    '965-taiwan-union-agreement-collective-contract-individual-employment-effect.md', // ship-20261029-G3
    '966-taiwan-phone-number-identity-theft-aiding-fraud-suspect.md', // ship-20261029-G4
    '967-taiwan-pedestrian-public-facility-injury-state-compensation-abroad.md', // ship-20261029-G5
    '968-taiwan-foreign-spouse-residence-expired-in-prison-release-detention-reapply.md', // ship-20261029-G6
  ],
  'zh-hant': [
    '964-taiwan-foreign-debt-lawsuit-without-foreign-judgment-governing-law.md', // ship-20261029-G2
    '965-taiwan-union-agreement-collective-contract-individual-employment-effect.md', // ship-20261029-G3
    '966-taiwan-phone-number-identity-theft-aiding-fraud-suspect.md', // ship-20261029-G4
    '967-taiwan-pedestrian-public-facility-injury-state-compensation-abroad.md', // ship-20261029-G5
    '968-taiwan-foreign-spouse-residence-expired-in-prison-release-detention-reapply.md', // ship-20261029-G6
  ],
  'ja': [
    '964-taiwan-foreign-debt-lawsuit-without-foreign-judgment-governing-law.md', // ship-20261029-G2
    '965-taiwan-union-agreement-collective-contract-individual-employment-effect.md', // ship-20261029-G3
    '966-taiwan-phone-number-identity-theft-aiding-fraud-suspect.md', // ship-20261029-G4
    '967-taiwan-pedestrian-public-facility-injury-state-compensation-abroad.md', // ship-20261029-G5
    '968-taiwan-foreign-spouse-residence-expired-in-prison-release-detention-reapply.md', // ship-20261029-G6
  ],
  'en': [
    '964-taiwan-foreign-debt-lawsuit-without-foreign-judgment-governing-law.md', // ship-20261029-G2
    '965-taiwan-union-agreement-collective-contract-individual-employment-effect.md', // ship-20261029-G3
    '966-taiwan-phone-number-identity-theft-aiding-fraud-suspect.md', // ship-20261029-G4
    '967-taiwan-pedestrian-public-facility-injury-state-compensation-abroad.md', // ship-20261029-G5
    '968-taiwan-foreign-spouse-residence-expired-in-prison-release-detention-reapply.md', // ship-20261029-G6
  ],
  'es': [
    '964-taiwan-foreign-debt-lawsuit-without-foreign-judgment-governing-law.md', // ship-20261029-G2
    '965-taiwan-union-agreement-collective-contract-individual-employment-effect.md', // ship-20261029-G3
    '966-taiwan-phone-number-identity-theft-aiding-fraud-suspect.md', // ship-20261029-G4
    '967-taiwan-pedestrian-public-facility-injury-state-compensation-abroad.md', // ship-20261029-G5
    '968-taiwan-foreign-spouse-residence-expired-in-prison-release-detention-reapply.md', // ship-20261029-G6
  ],
} as const;

/** Weekday expert columns published 2026-10-30, in source order. */
export const COUNTRY_COLUMN_FILES_20261030 = {
  'ko': [
    '969-taiwan-offshore-crypto-exchange-withdrawal-suspension-arbitration-insolvency.md', // ship-20261030-G1
    '970-taiwan-insurance-beneficiary-suspected-in-insured-death-family-claims.md', // ship-20261030-G2
    '971-taiwan-labor-lawsuit-court-lawyer-interpreter-costs-legal-aid.md', // ship-20261030-G3
    '972-taiwan-subsidiary-capital-increase-remittance-differs-approved-amount.md', // ship-20261030-G4
    '974-taiwan-resale-home-loan-shortfall-cash-difference-rescission.md', // ship-20261030-G6
  ],
  'zh-hant': [
    '969-taiwan-offshore-crypto-exchange-withdrawal-suspension-arbitration-insolvency.md', // ship-20261030-G1
    '970-taiwan-insurance-beneficiary-suspected-in-insured-death-family-claims.md', // ship-20261030-G2
    '971-taiwan-labor-lawsuit-court-lawyer-interpreter-costs-legal-aid.md', // ship-20261030-G3
    '972-taiwan-subsidiary-capital-increase-remittance-differs-approved-amount.md', // ship-20261030-G4
    '974-taiwan-resale-home-loan-shortfall-cash-difference-rescission.md', // ship-20261030-G6
  ],
  'ja': [
    '969-taiwan-offshore-crypto-exchange-withdrawal-suspension-arbitration-insolvency.md', // ship-20261030-G1
    '970-taiwan-insurance-beneficiary-suspected-in-insured-death-family-claims.md', // ship-20261030-G2
    '971-taiwan-labor-lawsuit-court-lawyer-interpreter-costs-legal-aid.md', // ship-20261030-G3
    '972-taiwan-subsidiary-capital-increase-remittance-differs-approved-amount.md', // ship-20261030-G4
    '974-taiwan-resale-home-loan-shortfall-cash-difference-rescission.md', // ship-20261030-G6
  ],
  'en': [
    '969-taiwan-offshore-crypto-exchange-withdrawal-suspension-arbitration-insolvency.md', // ship-20261030-G1
    '970-taiwan-insurance-beneficiary-suspected-in-insured-death-family-claims.md', // ship-20261030-G2
    '971-taiwan-labor-lawsuit-court-lawyer-interpreter-costs-legal-aid.md', // ship-20261030-G3
    '972-taiwan-subsidiary-capital-increase-remittance-differs-approved-amount.md', // ship-20261030-G4
    '974-taiwan-resale-home-loan-shortfall-cash-difference-rescission.md', // ship-20261030-G6
  ],
  'es': [
    '969-taiwan-offshore-crypto-exchange-withdrawal-suspension-arbitration-insolvency.md', // ship-20261030-G1
    '970-taiwan-insurance-beneficiary-suspected-in-insured-death-family-claims.md', // ship-20261030-G2
    '971-taiwan-labor-lawsuit-court-lawyer-interpreter-costs-legal-aid.md', // ship-20261030-G3
    '972-taiwan-subsidiary-capital-increase-remittance-differs-approved-amount.md', // ship-20261030-G4
    '973-taiwan-resident-tax-overseas-parents-children-dependent-exemption-documents.md', // ship-20261030-G5
    '974-taiwan-resale-home-loan-shortfall-cash-difference-rescission.md', // ship-20261030-G6
  ],
} as const;

/** Registered locale-specific batches through 2026-11-05, in filename order. */
function sameDayFilesOf(locale: string): readonly string[] {
  return [
    ...(WORLD_COLUMN_FILES_20261106[locale] ?? []),
    ...(GLOBAL_BIZ_W2_COLUMN_FILES_20261127[locale] ?? []),
    ...(GLOBAL_BIZ_COLUMN_FILES_20261124[locale] ?? []),
    ...(COLUMN_FILES_20261124_NEON_SHELF_PARTIAL1[locale] ?? []),
    ...(COLUMN_FILES_20261124_NEON_PARTIAL2[locale] ?? []),
    ...(NEON_S_COLUMN_FILES_20261124_B1_1124224106_1443ZH[locale] ?? []),
    ...(NEON_M_COLUMN_FILES_20261124_B1_1125035617[locale] ?? []),
    ...(NEON_BULK_COLUMN_FILES_20261125_B1_1125074127[locale] ?? []),
    ...(NEON_M_COLUMN_FILES_20261125_B2_1125080630[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_D[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_F[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_H[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_I[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_J[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_K[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_M[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_N[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_L[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_Q[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_P[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_O[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_S[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_R[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_T2[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_U2[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_V[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_X[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_Y[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_Z[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_A1[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_B1[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_C1[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_D1[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_E1[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_F1[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_G1[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_H1[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_I1[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_J1[locale] ?? []),
    ...(GEM_COLUMN_FILES_20261202_K1[locale] ?? []),
    ...(ASIA_MARKET_COLUMN_FILES_20261123[locale] ?? []),
    ...(COLS_EXPANSION_FILES_20261123[locale] ?? []),
    ...(COLS_EXPANSION_FILES_20261118[locale] ?? []),
    ...(COLS_EXPANSION_FILES_20261117[locale] ?? []),
    ...(COLS_EXPANSION_FILES_20261111[locale] ?? []),
    ...((TRAFFIC_JUDGMENT_COLUMN_FILES_20261111 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...(JA_GAP_COLUMN_FILES_20261110[locale] ?? []),
    ...(COLS_GAP_FILES_20261110[locale] ?? []),
    ...(BACKLOG_COLUMN_FILES_20261105[locale] ?? []),
    ...(EXPERTISE_COLUMN_FILES_20260930[locale as ExpertiseColumnLocale] ?? []),
    ...(TRAFFIC_COLUMN_FILES_20260930[locale as ExpertiseColumnLocale] ?? []),
    ...((TRAFFIC_COLUMN_FILES_20261001 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((EXPERTISE_COLUMN_FILES_20261001 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((DOMESTIC_ZH_COLUMN_FILES_20261001 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((EXPERTISE_COLUMN_FILES_20261002 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261002 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261003 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((ROAD_RAGE_COLUMN_FILES_20261003 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261004 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261005 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261006 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261007 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261013 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261014 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261015 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261016 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261018 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261020 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261022 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261023 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...(ARC_VISA_COLUMN_FILES_20261024[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261024 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((CASE_COLUMN_FILES_20261025 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...(CASE_TRANSLATION_COLUMN_FILES_20261026[locale] ?? []),
    ...((MARKET_EXPANSION_COLUMN_FILES_20261025 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261026 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261027 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261028 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261029 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261030 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((TRAFFIC_SCENE_COLUMN_FILES_20261014 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((TRAFFIC_SCENE_COLUMN_FILES_20261015 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((TRAFFIC_SCENE_COLUMN_FILES_20261021 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((TRAFFIC_SCENE_COLUMN_FILES_20261031 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((TRAFFIC_JUDGMENT_COLUMN_FILES_20261103 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((EXPERT_COLUMN_FILES_20261103 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((TRAFFIC_JUDGMENT_COLUMN_FILES_20261103_B as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((NEXT_TOPIC_COLUMN_FILES_20261010 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((AIR_COLUMN_FILES_20261011 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((GAP_COLUMN_FILES_20261010 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((SINGAPORE_COLUMN_FILES_20261010 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((AI_SEMICONDUCTOR_COLUMN_FILES_20261009 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((CRIMINAL_COLUMN_FILES_20261008 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((TAX_ACCOUNTING_COLUMN_FILES as Partial<Record<string, readonly string[]>>)[locale] ?? []),
  ].sort(byFileNumber);
}

const EXPERTISE_KO_FILES: readonly string[] = sameDayFilesOf('ko');

function expertiseFilesOf(locale: string): readonly string[] {
  return sameDayFilesOf(locale);
}

/** Slugs of the 2026-09-30 batch in `locale`, in source (filename) order; they lead the newest-first archive. */
export function expertiseSlugsFor(locale: string): string[] {
  return expertiseFilesOf(locale).map(slugOf);
}

/**
 * Archive lead of `locale`, newest first by date through 2026-11-05, with same-day
 * files in source order. Use this for newest-first ordering assertions;
 * `expertiseSlugsFor` stays in filename order for counts and column-number tie-breaks.
 */
export function archiveLeadSlugsFor(locale: string): string[] {
  const day20261030: readonly string[] = [
    ...((COUNTRY_COLUMN_FILES_20261030 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...(taxAccountingFilesPublishedOn('2026-10-30')[locale] ?? []),
  ];
  const day20261029: readonly string[] =
    (COUNTRY_COLUMN_FILES_20261029 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const day20261028: readonly string[] =
    (COUNTRY_COLUMN_FILES_20261028 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const day20261027: readonly string[] =
    (COUNTRY_COLUMN_FILES_20261027 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const day20261026: readonly string[] = [
    ...(CASE_LOCALE_ARC_PUBLICATION_DATES[locale] === '2026-10-26' ? ARC_VISA_FILES_20261024 : []),
    ...(CASE_TRANSLATION_COLUMN_FILES_20261026[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261026 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...(taxAccountingFilesPublishedOn('2026-10-26')[locale] ?? []),
  ];
  const day20261025: readonly string[] = [
    ...(CASE_LOCALE_ARC_PUBLICATION_DATES[locale] === '2026-10-25' ? ARC_VISA_FILES_20261024 : []),
    ...((CASE_COLUMN_FILES_20261025 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((MARKET_EXPANSION_COLUMN_FILES_20261025 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
  ];
  const day20261103: readonly string[] = [
    ...((TRAFFIC_JUDGMENT_COLUMN_FILES_20261103 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((EXPERT_COLUMN_FILES_20261103 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((TRAFFIC_JUDGMENT_COLUMN_FILES_20261103_B as Partial<Record<string, readonly string[]>>)[locale] ?? []),
  ];
  const day20261031: readonly string[] =
    (TRAFFIC_SCENE_COLUMN_FILES_20261031 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const day20261024: readonly string[] = [
    ...(CASE_LOCALE_ARC_PUBLICATION_DATES[locale] ? [] : ARC_VISA_COLUMN_FILES_20261024[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261024 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
  ];
  const day20261023: readonly string[] = [
    ...((COUNTRY_COLUMN_FILES_20261023 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...(taxAccountingFilesPublishedOn('2026-10-23')[locale] ?? []),
  ];
  const day20261022: readonly string[] = [
    ...((COUNTRY_COLUMN_FILES_20261022 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...(taxAccountingFilesPublishedOn('2026-10-22')[locale] ?? []),
  ];
  const day20261021: readonly string[] =
    (TRAFFIC_SCENE_COLUMN_FILES_20261021 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const day20261020: readonly string[] =
    (COUNTRY_COLUMN_FILES_20261020 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const day20261018: readonly string[] =
    (COUNTRY_COLUMN_FILES_20261018 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const day20261016: readonly string[] =
    (COUNTRY_COLUMN_FILES_20261016 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const day20261015: readonly string[] = [
    ...((COUNTRY_COLUMN_FILES_20261015 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((TRAFFIC_SCENE_COLUMN_FILES_20261015 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
  ];
  const day20261014: readonly string[] = [
    ...((COUNTRY_COLUMN_FILES_20261014 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((TRAFFIC_SCENE_COLUMN_FILES_20261014 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...(taxAccountingFilesPublishedOn('2026-10-14')[locale] ?? []),
  ];
  const day20261013: readonly string[] =
    (COUNTRY_COLUMN_FILES_20261013 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const day20261011: readonly string[] = [
    ...((NEXT_TOPIC_COLUMN_FILES_20261010 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((AIR_COLUMN_FILES_20261011 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
  ];
  const day20261010: readonly string[] = [
    ...((GAP_COLUMN_FILES_20261010 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((SINGAPORE_COLUMN_FILES_20261010 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
  ];
  const day20261009 = (AI_SEMICONDUCTOR_COLUMN_FILES_20261009 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const day20261008 = (CRIMINAL_COLUMN_FILES_20261008 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const day20261007: readonly string[] = [
    ...((COUNTRY_COLUMN_FILES_20261007 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...(taxAccountingFilesPublishedOn('2026-10-07')[locale] ?? []),
  ];
  const day20261006: readonly string[] = [
    ...((COUNTRY_COLUMN_FILES_20261006 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...(taxAccountingFilesPublishedOn('2026-10-06')[locale] ?? []),
  ];
  const day20261005: readonly string[] =
    (COUNTRY_COLUMN_FILES_20261005 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const current: readonly string[] =
    (COUNTRY_COLUMN_FILES_20261004 as Partial<Record<string, readonly string[]>>)[locale] ?? [];
  const latest: readonly string[] = [
    ...((COUNTRY_COLUMN_FILES_20261003 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((ROAD_RAGE_COLUMN_FILES_20261003 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
  ];
  const newest: readonly string[] = [
    ...((EXPERTISE_COLUMN_FILES_20261002 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((COUNTRY_COLUMN_FILES_20261002 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
  ];
  const newer: readonly string[] = [
    ...((TRAFFIC_COLUMN_FILES_20261001 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((EXPERTISE_COLUMN_FILES_20261001 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
    ...((DOMESTIC_ZH_COLUMN_FILES_20261001 as Partial<Record<string, readonly string[]>>)[locale] ?? []),
  ];
  // Same calendar day → source (filename) order, matching sortColumnPostsNewestFirst.
  const day20261007Slugs = [...day20261007].sort().map(slugOf);
  const day20261006Slugs = [...day20261006].sort().map(slugOf);
  const day20261005Slugs = [...day20261005].sort().map(slugOf);
  const currentSlugs = [...current].sort().map(slugOf);
  const latestSlugs = [...latest].sort().map(slugOf);
  const newestSlugs = [...newest].sort().map(slugOf);
  const newerSlugs = [...newer].sort().map(slugOf);
  const head = [...day20261023].sort().map(slugOf).concat([...day20261022].sort().map(slugOf), [...day20261021].sort().map(slugOf), [...day20261020].sort().map(slugOf), [...day20261018].sort().map(slugOf), [...day20261016].sort().map(slugOf), [...day20261015].sort().map(slugOf), [...day20261014].sort().map(slugOf), [...day20261013].sort().map(slugOf), [...day20261011].sort().map(slugOf), [...day20261010].sort().map(slugOf), [...day20261009].sort().map(slugOf), [...day20261008].sort().map(slugOf), day20261007Slugs, day20261006Slugs, day20261005Slugs, currentSlugs, latestSlugs, newestSlugs, newerSlugs);
  const latestHead = [...(BACKLOG_COLUMN_FILES_20261105[locale] ?? [])].sort(byFileNumber).map(slugOf).concat([...day20261103].sort(byFileNumber).map(slugOf).concat([...day20261031].sort().map(slugOf), [...day20261030].sort().map(slugOf), [...day20261029].sort().map(slugOf), [...day20261028].sort().map(slugOf), [...day20261027].sort().map(slugOf), [...day20261026].sort().map(slugOf), [...day20261025].sort().map(slugOf), [...day20261024].sort().map(slugOf), head));
  return [...latestHead, ...expertiseSlugsFor(locale).filter((slug) => !latestHead.includes(slug))];
}

/** Locale is explicit because translated cases have a later publication date than their originals. */
export function archiveLeadPublicationDate(slug: string, locale: string): string {
  if (Object.values(WORLD_COLUMN_FILES_20261106).flat().map(slugOf).includes(slug)) return '2026-11-06';
  if (Object.values(GLOBAL_BIZ_W2_COLUMN_FILES_20261127).flat().map(slugOf).includes(slug)) return '2026-11-27';
  if (Object.values(GLOBAL_BIZ_COLUMN_FILES_20261124).flat().map(slugOf).includes(slug)) return '2026-11-24';
  if (Object.values(COLUMN_FILES_20261124_NEON_SHELF_PARTIAL1).flat().map(slugOf).includes(slug)) return '2026-11-24';
  if (Object.values(COLUMN_FILES_20261124_NEON_PARTIAL2).flat().map(slugOf).includes(slug)) return '2026-11-24';
  if (Object.values(NEON_S_COLUMN_FILES_20261124_B1_1124224106_1443ZH).flat().map(slugOf).includes(slug)) return '2026-11-24';
  if (Object.values(NEON_M_COLUMN_FILES_20261124_B1_1125035617).flat().map(slugOf).includes(slug)) return '2026-11-24';
  if (Object.values(NEON_BULK_COLUMN_FILES_20261125_B1_1125074127).flat().map(slugOf).includes(slug)) return '2026-11-25';
  if (Object.values(NEON_M_COLUMN_FILES_20261125_B2_1125080630).flat().map(slugOf).includes(slug)) return '2026-11-25';
  if (Object.values(GEM_COLUMN_FILES_20261202).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_D).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_F).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_H).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_I).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_J).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_K).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_M).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_N).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_L).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_Q).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_P).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_O).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_S).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_R).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_T2).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_U2).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_V).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_X).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_Y).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_Z).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_A1).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_B1).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_C1).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_D1).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_E1).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_F1).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_G1).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_H1).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_I1).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_J1).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(GEM_COLUMN_FILES_20261202_K1).flat().map(slugOf).includes(slug)) return '2026-12-02';
  if (Object.values(ASIA_MARKET_COLUMN_FILES_20261123).flat().map(slugOf).includes(slug)) return '2026-11-23';
  if (Object.values(COLS_EXPANSION_FILES_20261123).flat().map(slugOf).includes(slug)) return '2026-11-23';
  if (Object.values(COLS_EXPANSION_FILES_20261118).flat().map(slugOf).includes(slug)) return '2026-11-18';
  if (Object.values(COLS_EXPANSION_FILES_20261117).flat().map(slugOf).includes(slug)) return '2026-11-17';
  if ([...Object.values(COLS_EXPANSION_FILES_20261111), ...Object.values(TRAFFIC_JUDGMENT_COLUMN_FILES_20261111)].flat().map(slugOf).includes(slug)) return '2026-11-11';
  if ([...Object.values(JA_GAP_COLUMN_FILES_20261110), ...Object.values(COLS_GAP_FILES_20261110)].flat().map(slugOf).includes(slug)) return '2026-11-10';
  if (BACKLOG_COLUMN_FILES_20261105[locale]?.map(slugOf).includes(slug)) return '2026-11-05';
  if ([...Object.values(COUNTRY_COLUMN_FILES_20261030), ...Object.values(taxAccountingFilesPublishedOn('2026-10-30')).filter((files): files is readonly string[] => files !== undefined)].flat().map(slugOf).includes(slug)) return '2026-10-30';
  if (Object.values(COUNTRY_COLUMN_FILES_20261029).flat().map(slugOf).includes(slug)) return '2026-10-29';
  if (Object.values(COUNTRY_COLUMN_FILES_20261028).flat().map(slugOf).includes(slug)) return '2026-10-28';
  if (Object.values(COUNTRY_COLUMN_FILES_20261027).flat().map(slugOf).includes(slug)) return '2026-10-27';
  if (CASE_TRANSLATION_COLUMN_FILES_20261026[locale]?.map(slugOf).includes(slug)) return '2026-10-26';
  const day20261026 = [...Object.values(COUNTRY_COLUMN_FILES_20261026), ...Object.values(taxAccountingFilesPublishedOn('2026-10-26')).filter((files): files is readonly string[] => files !== undefined)].flat().map(slugOf);
  if (day20261026.includes(slug)) return '2026-10-26';
  if (Object.values(CASE_COLUMN_FILES_20261025).flat().map(slugOf).includes(slug)) return '2026-10-25';
  if (Object.values(MARKET_EXPANSION_COLUMN_FILES_20261025).flat().map(slugOf).includes(slug)) return '2026-10-25';
  if (ARC_VISA_FILES_20261024.map(slugOf).includes(slug)) return CASE_LOCALE_ARC_PUBLICATION_DATES[locale] ?? '2026-10-24';
  if (Object.values(COUNTRY_COLUMN_FILES_20261024).flat().map(slugOf).includes(slug)) return '2026-10-24';
  if (Object.values(COUNTRY_COLUMN_FILES_20261023).flat().map(slugOf).includes(slug)) return '2026-10-23';
  const day20261022 = [...Object.values(COUNTRY_COLUMN_FILES_20261022), ...Object.values(taxAccountingFilesPublishedOn('2026-10-22')).filter((files): files is readonly string[] => files !== undefined)].flat().map(slugOf);
  if (day20261022.includes(slug)) return '2026-10-22';
  if (Object.values(TRAFFIC_JUDGMENT_COLUMN_FILES_20261103).flat().map(slugOf).includes(slug)) return '2026-11-03';
  if (Object.values(EXPERT_COLUMN_FILES_20261103).flat().map(slugOf).includes(slug)) return '2026-11-03';
  if (Object.values(TRAFFIC_JUDGMENT_COLUMN_FILES_20261103_B).flat().map(slugOf).includes(slug)) return '2026-11-03';
  if (Object.values(TRAFFIC_SCENE_COLUMN_FILES_20261031).flat().map(slugOf).includes(slug)) return '2026-10-31';
  if (Object.values(TRAFFIC_SCENE_COLUMN_FILES_20261021).flat().map(slugOf).includes(slug)) return '2026-10-21';
  if (Object.values(COUNTRY_COLUMN_FILES_20261020).flat().map(slugOf).includes(slug)) return '2026-10-20';
  if (Object.values(COUNTRY_COLUMN_FILES_20261018).flat().map(slugOf).includes(slug)) return '2026-10-18';
  if (Object.values(COUNTRY_COLUMN_FILES_20261016).flat().map(slugOf).includes(slug)) return '2026-10-16';
  if ([...Object.values(COUNTRY_COLUMN_FILES_20261015), ...Object.values(TRAFFIC_SCENE_COLUMN_FILES_20261015)].flat().map(slugOf).includes(slug)) return '2026-10-15';
  const day20261014 = [...Object.values(COUNTRY_COLUMN_FILES_20261014), ...Object.values(TRAFFIC_SCENE_COLUMN_FILES_20261014), ...Object.values(taxAccountingFilesPublishedOn('2026-10-14')).filter((files): files is readonly string[] => files !== undefined)].flat().map(slugOf);
  if (day20261014.includes(slug)) return '2026-10-14';
  if (Object.values(COUNTRY_COLUMN_FILES_20261013).flat().map(slugOf).includes(slug)) return '2026-10-13';
  if (Object.values(AIR_COLUMN_FILES_20261011).flat().map(slugOf).includes(slug)) return AIR_COLUMN_PUBLICATION_DATE;
  if (Object.values(NEXT_TOPIC_COLUMN_FILES_20261010).flat().map(slugOf).includes(slug)) return '2026-10-11';
  if (Object.values(GAP_COLUMN_FILES_20261010).flat().map(slugOf).includes(slug)) return '2026-10-10';
  if (Object.values(SINGAPORE_COLUMN_FILES_20261010).flat().map(slugOf).includes(slug)) return '2026-10-10';
  if (Object.values(AI_SEMICONDUCTOR_COLUMN_FILES_20261009).flat().map(slugOf).includes(slug)) return '2026-10-09';
  if (Object.values(CRIMINAL_COLUMN_FILES_20261008).flat().map(slugOf).includes(slug)) return '2026-10-08';
  const day20261007 = [...Object.values(COUNTRY_COLUMN_FILES_20261007), ...Object.values(taxAccountingFilesPublishedOn('2026-10-07')).filter((files): files is readonly string[] => files !== undefined)].flat().map(slugOf);
  if (day20261007.includes(slug)) return '2026-10-07';
  const day20261006 = [...Object.values(COUNTRY_COLUMN_FILES_20261006), ...Object.values(taxAccountingFilesPublishedOn('2026-10-06')).filter((files): files is readonly string[] => files !== undefined)].flat().map(slugOf);
  if (day20261006.includes(slug)) return '2026-10-06';
  const day20261005 = Object.values(COUNTRY_COLUMN_FILES_20261005).flat().map(slugOf);
  if (day20261005.includes(slug)) return '2026-10-05';
  const current = Object.values(COUNTRY_COLUMN_FILES_20261004).flat().map(slugOf);
  if (current.includes(slug)) return '2026-10-04';
  const latest = [...Object.values(COUNTRY_COLUMN_FILES_20261003), ...Object.values(ROAD_RAGE_COLUMN_FILES_20261003)].flat().map(slugOf);
  if (latest.includes(slug)) return '2026-10-03';
  const newest = [
    ...Object.values(EXPERTISE_COLUMN_FILES_20261002),
    ...Object.values(COUNTRY_COLUMN_FILES_20261002),
  ].flat().map(slugOf);
  if (newest.includes(slug)) return '2026-10-02';
  const newer = [
    ...Object.values(TRAFFIC_COLUMN_FILES_20261001),
    ...Object.values(EXPERTISE_COLUMN_FILES_20261001),
    ...Object.values(DOMESTIC_ZH_COLUMN_FILES_20261001),
  ].flat().map(slugOf);
  return newer.includes(slug) ? '2026-10-01' : '2026-09-30';
}

/** Files of the 2026-09-30 batch in `locale` that have no Korean twin. */
export function expertiseNativeFiles(locale: string): string[] {
  return locale === 'ko' ? [] : expertiseFilesOf(locale).filter((file) => !EXPERTISE_KO_FILES.includes(file));
}

/** Korean files of the 2026-09-30 batch that `locale` does not carry (the guidance locales carry none of them). */
export function koFilesAbsentFromLocale(locale: string): string[] {
  if (locale === 'ko') return [];
  const present = expertiseFilesOf(locale);
  return EXPERTISE_KO_FILES.filter((file) => !present.includes(file));
}

/** Every native (no Korean twin) file of `locale`: the 2026-09-29 natives plus the 2026-09-30 ones. */
export function allNativeFiles(locale: string): string[] {
  const earlier: readonly string[] = NATIVE_LOCALE_COLUMN_FILES[locale as NativeColumnLocale] ?? [];
  return [...earlier, ...expertiseNativeFiles(locale)].sort();
}

const EXPERTISE_SLUGS_20260930: ReadonlySet<string> = new Set(
  [
    ...Object.values(WORLD_COLUMN_FILES_20261106),
    ...Object.values(GLOBAL_BIZ_W2_COLUMN_FILES_20261127),
    ...Object.values(GLOBAL_BIZ_COLUMN_FILES_20261124),
    ...Object.values(COLUMN_FILES_20261124_NEON_SHELF_PARTIAL1),
    ...Object.values(COLUMN_FILES_20261124_NEON_PARTIAL2),
    ...Object.values(NEON_S_COLUMN_FILES_20261124_B1_1124224106_1443ZH),
    ...Object.values(NEON_M_COLUMN_FILES_20261124_B1_1125035617),
    ...Object.values(NEON_BULK_COLUMN_FILES_20261125_B1_1125074127),
    ...Object.values(NEON_M_COLUMN_FILES_20261125_B2_1125080630),
    ...Object.values(GEM_COLUMN_FILES_20261202),
    ...Object.values(GEM_COLUMN_FILES_20261202_D),
    ...Object.values(GEM_COLUMN_FILES_20261202_F),
    ...Object.values(GEM_COLUMN_FILES_20261202_H),
    ...Object.values(GEM_COLUMN_FILES_20261202_I),
    ...Object.values(GEM_COLUMN_FILES_20261202_J),
    ...Object.values(GEM_COLUMN_FILES_20261202_K),
    ...Object.values(GEM_COLUMN_FILES_20261202_M),
    ...Object.values(GEM_COLUMN_FILES_20261202_N),
    ...Object.values(GEM_COLUMN_FILES_20261202_L),
    ...Object.values(GEM_COLUMN_FILES_20261202_Q),
    ...Object.values(GEM_COLUMN_FILES_20261202_P),
    ...Object.values(GEM_COLUMN_FILES_20261202_O),
    ...Object.values(GEM_COLUMN_FILES_20261202_S),
    ...Object.values(GEM_COLUMN_FILES_20261202_R),
    ...Object.values(GEM_COLUMN_FILES_20261202_T2),
    ...Object.values(GEM_COLUMN_FILES_20261202_U2),
    ...Object.values(GEM_COLUMN_FILES_20261202_V),
    ...Object.values(GEM_COLUMN_FILES_20261202_X),
    ...Object.values(GEM_COLUMN_FILES_20261202_Y),
    ...Object.values(GEM_COLUMN_FILES_20261202_Z),
    ...Object.values(GEM_COLUMN_FILES_20261202_A1),
    ...Object.values(GEM_COLUMN_FILES_20261202_B1),
    ...Object.values(GEM_COLUMN_FILES_20261202_C1),
    ...Object.values(GEM_COLUMN_FILES_20261202_D1),
    ...Object.values(GEM_COLUMN_FILES_20261202_E1),
    ...Object.values(GEM_COLUMN_FILES_20261202_F1),
    ...Object.values(GEM_COLUMN_FILES_20261202_G1),
    ...Object.values(GEM_COLUMN_FILES_20261202_H1),
    ...Object.values(GEM_COLUMN_FILES_20261202_I1),
    ...Object.values(GEM_COLUMN_FILES_20261202_J1),
    ...Object.values(GEM_COLUMN_FILES_20261202_K1),
    ...Object.values(ASIA_MARKET_COLUMN_FILES_20261123),
    ...Object.values(COLS_EXPANSION_FILES_20261123),
    ...Object.values(COLS_EXPANSION_FILES_20261118),
    ...Object.values(COLS_EXPANSION_FILES_20261117),
    ...Object.values(COLS_EXPANSION_FILES_20261111),
    ...Object.values(TRAFFIC_JUDGMENT_COLUMN_FILES_20261111),
    ...Object.values(JA_GAP_COLUMN_FILES_20261110),
    ...Object.values(COLS_GAP_FILES_20261110),
    ...Object.values(BACKLOG_COLUMN_FILES_20261105),
    ...Object.values(EXPERTISE_COLUMN_FILES_20260930),
    ...Object.values(TRAFFIC_COLUMN_FILES_20260930),
    ...Object.values(TRAFFIC_COLUMN_FILES_20261001),
    ...Object.values(EXPERTISE_COLUMN_FILES_20261001),
    ...Object.values(DOMESTIC_ZH_COLUMN_FILES_20261001),
    ...Object.values(EXPERTISE_COLUMN_FILES_20261002),
    ...Object.values(COUNTRY_COLUMN_FILES_20261002),
    ...Object.values(COUNTRY_COLUMN_FILES_20261003),
    ...Object.values(ROAD_RAGE_COLUMN_FILES_20261003),
    ...Object.values(COUNTRY_COLUMN_FILES_20261004),
    ...Object.values(COUNTRY_COLUMN_FILES_20261005),
    ...Object.values(COUNTRY_COLUMN_FILES_20261006),
    ...Object.values(COUNTRY_COLUMN_FILES_20261007),
    ...Object.values(COUNTRY_COLUMN_FILES_20261013),
    ...Object.values(COUNTRY_COLUMN_FILES_20261014),
    ...Object.values(COUNTRY_COLUMN_FILES_20261015),
    ...Object.values(COUNTRY_COLUMN_FILES_20261016),
    ...Object.values(COUNTRY_COLUMN_FILES_20261018),
    ...Object.values(COUNTRY_COLUMN_FILES_20261020),
    ...Object.values(COUNTRY_COLUMN_FILES_20261022),
    ...Object.values(COUNTRY_COLUMN_FILES_20261023),
    ARC_VISA_FILES_20261024,
    ...Object.values(COUNTRY_COLUMN_FILES_20261024),
    ...Object.values(CASE_COLUMN_FILES_20261025),
    ...Object.values(MARKET_EXPANSION_COLUMN_FILES_20261025),
    ...Object.values(COUNTRY_COLUMN_FILES_20261026),
    ...Object.values(COUNTRY_COLUMN_FILES_20261027),
    ...Object.values(COUNTRY_COLUMN_FILES_20261028),
    ...Object.values(COUNTRY_COLUMN_FILES_20261029),
    ...Object.values(COUNTRY_COLUMN_FILES_20261030),
    ...Object.values(TRAFFIC_SCENE_COLUMN_FILES_20261014),
    ...Object.values(TRAFFIC_SCENE_COLUMN_FILES_20261015),
    ...Object.values(TRAFFIC_SCENE_COLUMN_FILES_20261021),
    ...Object.values(TRAFFIC_SCENE_COLUMN_FILES_20261031),
    ...Object.values(TRAFFIC_JUDGMENT_COLUMN_FILES_20261103),
    ...Object.values(EXPERT_COLUMN_FILES_20261103),
    ...Object.values(TRAFFIC_JUDGMENT_COLUMN_FILES_20261103_B),
    ...Object.values(NEXT_TOPIC_COLUMN_FILES_20261010),
    ...Object.values(AIR_COLUMN_FILES_20261011),
    ...Object.values(GAP_COLUMN_FILES_20261010),
    ...Object.values(SINGAPORE_COLUMN_FILES_20261010),
    ...Object.values(AI_SEMICONDUCTOR_COLUMN_FILES_20261009),
    ...Object.values(CRIMINAL_COLUMN_FILES_20261008),
    ...Object.values(TAX_ACCOUNTING_COLUMN_FILES),
  ].flat().map(slugOf),
);

/** True for any file/slug of the 2026-09-30 batch, in any locale. */
export function isExpertiseColumnFile20260930(file: string): boolean {
  return EXPERTISE_SLUGS_20260930.has(slugOf(file));
}

export function isExpertiseColumnSlug20260930(slug: string): boolean {
  return EXPERTISE_SLUGS_20260930.has(slug);
}

/** Posts of `locale` with no Korean twin (2026-09-29 and 2026-09-30 natives). */
export function isNativeOrExpertiseNativeSlug(locale: string, slug: string): boolean {
  return (
    isNativeLocaleColumnSlug(slug) ||
    expertiseNativeFiles(locale).some((file) => slugOf(file) === slug)
  );
}
