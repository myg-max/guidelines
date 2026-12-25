/* Only clinician-approved comparisons belong in this file. */
window.GL_CLINICAL_CHANGES = Object.freeze({});

/* Approved roundup wording; separate from full edition comparisons. */
window.GL_TOPIC_UPDATE_NOTES=Object.freeze({
  "nice|NG257": {
    "title": "Fertility problems",
    "edition": "NICE NG257, March 2026. Replaces CG156.",
    "month": "December 2026",
    "rows": [
      {
        "title": "Endometriosis",
        "ref": "§1.36.1 to 1.36.2",
        "url": "https://www.nice.org.uk/guidance/ng257/chapter/management-of-female-factor-fertility-problems",
        "before": "Mild endometriosis was grouped with unexplained infertility and mild male factor: do not routinely offer IUI, with or without ovarian stimulation.",
        "now": "Endometriosis has its own pathway. Discuss expectant management for up to 2 years or surgical treatment. If no pregnancy after that, or if neither is appropriate: consider up to 4 cycles of IUI with gonadotrophin stimulation before IVF, or offer IVF."
      },
      {
        "title": "Unexplained infertility",
        "ref": "§1.38.2 to 1.38.3",
        "url": "https://www.nice.org.uk/guidance/ng257/chapter/Unexplained-fertility-problems",
        "now": "After 2 years of trying through regular unprotected vaginal intercourse, discuss options: consider up to 4 cycles of IUI with gonadotrophin stimulation before IVF, or offer IVF. Do not offer ovarian stimulation as a stand-alone treatment."
      },
      {
        "title": "IVF under 40",
        "ref": "§1.39.6 to 1.39.7",
        "url": "https://www.nice.org.uk/guidance/ng257/chapter/Access-criteria-for-in-vitro-fertilisation-IVF",
        "now": "Under 40: offer an initial 3 full cycles. After 3 full cycles without a pregnancy, discuss and consider up to 3 further full cycles. On reaching 40: complete any current cycle, no more."
      }
    ]
  },
  "nice|NG126": {
    "title": "Anti-D in ectopic pregnancy and miscarriage",
    "edition": "NICE NG126, updated 17 June 2026.",
    "month": "December 2026",
    "rows": [
      {
        "title": "Up to 11+6 weeks",
        "ref": "§1.18.1",
        "url": "https://www.nice.org.uk/guidance/ng126/chapter/anti-d-immunoglobulin-prophylaxis",
        "now": "Do not offer anti-D for ectopic pregnancy, miscarriage or threatened miscarriage up to and including 11+6 weeks, including with surgery. If ultrasound and LMP dates differ, use the ultrasound."
      },
      {
        "title": "12+0 to 12+6 weeks",
        "ref": "§1.18.2",
        "url": "https://www.nice.org.uk/guidance/ng126/chapter/anti-d-immunoglobulin-prophylaxis",
        "now": "Offer at least 250 IU (50 micrograms) to RhD-negative women having medical or surgical management of ectopic pregnancy or miscarriage."
      },
      {
        "title": "Threatened miscarriage, 12+0 to 12+6 weeks",
        "ref": "§1.18.3",
        "url": "https://www.nice.org.uk/guidance/ng126/chapter/anti-d-immunoglobulin-prophylaxis",
        "now": "Consider at least 250 IU (50 micrograms) for RhD-negative women if bleeding is heavy or recurrent."
      }
    ]
  }
});
