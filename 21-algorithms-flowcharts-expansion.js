// Supplemental cards for published clinical pathways.
algos.push(
    {
        "id": 81,
        "title": "Emergency contraception",
        "sub": "Copper IUD, ulipristal or levonorgestrel",
        "cat": "Contraception and urogynaecology",
        "code": "CoSRH 2026",
        "src": "CoSRH EC, amended April 2026 • Algorithms 1 and 2",
        "href": "https://www.cosrh.org/Common/Uploaded%20files/documents/fsrh-guideline-emergency-contraception03dec2020-amendedjuly2023-11jul.pdf#page=13",
        "checked": "10 Dec 2026",
        "blocks": [
            {
                "k": "trigger",
                "text": "Unprotected sexual intercourse (UPSI) or contraceptive failure. Take a history of every episode this cycle and estimate the earliest likely date of ovulation. [CoSRH EC Algorithm 1]"
            },
            {
                "k": "route",
                "title": "FIRST CONSIDER THE COPPER IUD",
                "lines": [
                    "{c:Most effective option:} offer if eligible within {b:5 days} of the first UPSI in the cycle or within {b:5 days} of the earliest estimated ovulation date, whichever is later. [CoSRH EC Algorithm 1, §2]",
                    "{c:Earlier or uncertain exposure:} if earlier UPSI was more than 120 hours ago or its timing is uncertain, check eligibility against the ovulation window. [CoSRH EC Algorithm 1]"
                ],
                "more": [
                    {
                        "h": "If timing is unclear",
                        "lines": [
                            "If the last UPSI was less than 120 hours ago but earlier exposure was over 120 hours ago or uncertain, and the ovulation window cannot establish IUD eligibility, offer oral EC as appropriate. Consider a pregnancy test if UPSI occurred more than 21 days ago. [CoSRH EC Algorithm 1]",
                            "If the last UPSI was definitely more than 120 hours ago, oral EC is unlikely to be effective. Offer the copper IUD if within its ovulation-based window. [CoSRH EC Algorithm 1]"
                        ]
                    }
                ]
            },
            {
                "k": "route",
                "title": "CHOOSE ORAL EC IF THE IUD IS UNSUITABLE OR DECLINED",
                "lines": [
                    "{c:96 to 120 hours:} ulipristal acetate (UPA) is the only oral EC likely to work. [CoSRH EC Algorithm 2, §2]",
                    "{c:Under 96 hours:} favour UPA if UPSI was likely during the 5 days before ovulation or timing relative to ovulation is unclear. In other cases consider levonorgestrel (LNG) if immediate quick-start is preferred or UPA is unsuitable. LNG is licensed up to 72 hours. [CoSRH EC Algorithm 2, §2]",
                    "{r:After ovulation:} oral EC is unlikely to work. Reconsider the copper IUD if eligible. [CoSRH EC Algorithm 2]"
                ],
                "more": [
                    {
                        "h": "Weight and interactions",
                        "lines": [
                            "If BMI is over {b:26 kg/m²} or weight over {b:70 kg}, consider UPA or double-dose LNG ({b:3 mg}); comparative effectiveness is uncertain. [CoSRH EC Algorithm 2, §9.2]",
                            "With enzyme inducers, prefer a copper IUD. If unsuitable, consider LNG {b:3 mg}; effectiveness is uncertain. UPA is not recommended in this situation. Recent progestogen can reduce UPA effectiveness; avoid UPA in severe asthma managed with oral glucocorticoids. [CoSRH EC §§10–11]"
                        ]
                    }
                ]
            },
            {
                "k": "route",
                "title": "PLAN ONGOING CONTRACEPTION",
                "lines": [
                    "{c:After LNG:} quick-start a suitable hormonal method immediately. {c:After UPA:} wait {b:5 days} to start hormonal contraception. [CoSRH EC §18.2]",
                    "Use condoms or abstain until the method is effective. Oral EC does not protect against later UPSI. [CoSRH EC §§17–18]"
                ],
                "more": [
                    {
                        "h": "Breastfeeding and testing",
                        "lines": [
                            "Breastfeeding does not need to be interrupted after a single dose of UPA-EC. [CoSRH EC §12.2, April 2026 amendment]",
                            "When quick-starting contraception after EC, advise a pregnancy test at least 21 days after the last UPSI. [CoSRH EC §18.2]"
                        ]
                    }
                ]
            },
            {
                "k": "final",
                "lines": [
                    "Explain what the chosen method covers, how to start ongoing contraception and when to test. [CoSRH EC §§17–18]"
                ]
            }
        ],
        "flags": [
            "Oral EC is unlikely to work after ovulation. [CoSRH EC Algorithm 2]",
            "Known last UPSI more than 120 hours ago: assess the copper IUD ovulation window. [CoSRH EC Algorithm 1]"
        ],
        "trap": "{r:Do not count only from the most recent episode when assessing copper IUD eligibility.} Check the first UPSI in the cycle and the earliest estimated ovulation date. [CoSRH EC Algorithm 1, §2]",
        "walk": [
            {
                "q": "Is the copper IUD within the EC window?",
                "yes": 1,
                "no": 2,
                "sub": "Within 5 days of first UPSI this cycle or within 5 days of earliest estimated ovulation, whichever is later. [CoSRH EC Algorithm 1]"
            },
            {
                "q": "Is it suitable and accepted?",
                "yes": 3,
                "no": 2
            },
            {
                "q": "Was the last UPSI definitely more than 120 hours ago, or has ovulation already occurred?",
                "yes": 4,
                "no": 5
            },
            {
                "end": "Offer the copper IUD. It can provide immediate ongoing contraception. [CoSRH EC Algorithm 1]",
                "tone": "green"
            },
            {
                "end": "Oral EC is unlikely to be effective. Reassess copper IUD eligibility and discuss suitable ongoing contraception. [CoSRH EC Algorithms 1–2]",
                "tone": "amber"
            },
            {
                "q": "Could the last UPSI be 96 to 120 hours ago?",
                "yes": 6,
                "no": 7,
                "sub": "Include unknown timing; reassess copper IUD eligibility. [CoSRH EC Algorithm 2]"
            },
            {
                "end": "UPA is the only oral option likely to work in this window, if suitable. Check interactions; delay hormonal quick-start 5 days. [CoSRH EC Algorithm 2]",
                "tone": "green"
            },
            {
                "end": "Use Algorithm 2: favour UPA near estimated ovulation; otherwise consider weight, earlier progestogen, enzyme inducers and need for immediate quick-start. [CoSRH EC Algorithm 2]",
                "tone": "green"
            }
        ],
        "quiz": {
            "q": "At 102 hours since UPSI, the copper IUD is declined. Which oral option is likely to work if suitable and ovulation has not yet occurred?",
            "opts": [
                "Levonorgestrel alone",
                "Ulipristal acetate",
                "Both together",
                "No oral option in this window"
            ],
            "a": 1,
            "why": "UPA is the only oral option likely to be effective at 96 to 120 hours. [CoSRH EC Algorithm 2]",
            "ref": "CoSRH EC, amended April 2026"
        },
        "pearls": [
            "Copper IUD first if appropriate. [CoSRH EC Algorithm 1]",
            "After UPA, wait 5 days before starting hormonal contraception. [CoSRH EC §18.2]"
        ]
    },
    {
        "id": 82,
        "title": "Non-visible IUD threads",
        "sub": "Locate the device before assuming expulsion",
        "cat": "Contraception and urogynaecology",
        "code": "CoSRH 2025",
        "src": "CoSRH IUC, amended January 2025 • Figure 2",
        "href": "https://www.cosrh.org/Common/Uploaded%20files/documents/fsrh-clinical-guideline-intrauterine-contraception-mar-23-amended-jan-25.pdf#page=122",
        "checked": "10 Dec 2026",
        "blocks": [
            {
                "k": "trigger",
                "text": "Intrauterine contraception (IUC) threads are not visible on speculum examination. [CoSRH IUC Figure 2]"
            },
            {
                "k": "route",
                "title": "EXCLUDE PREGNANCY AND ARRANGE ULTRASOUND",
                "lines": [
                    "Exclude pregnancy, consider emergency contraception and provide alternative contraception while locating the device. [CoSRH IUC Figure 2]",
                    "{r:If perforation is suspected:} arrange urgent ultrasound, for example after recent insertion with pain. [CoSRH IUC §14.8.1]"
                ],
                "more": [
                    {
                        "h": "What missing threads can mean",
                        "lines": [
                            "The threads may have retracted with the device still correctly positioned. Exclude expulsion, perforation and pregnancy. [CoSRH IUC §14.8.1]"
                        ]
                    }
                ]
            },
            {
                "k": "route",
                "title": "IUC CORRECTLY IN THE UTERINE CAVITY",
                "lines": [
                    "Reassure and leave in situ until removal is due or requested. Do not retrieve threads simply because they are not visible. [CoSRH IUC Figure 2]"
                ],
                "more": [
                    {
                        "h": "If removal is required",
                        "lines": [
                            "Confirm location and exclude pregnancy before uterine instrumentation. Only an appropriately trained clinician should attempt it. Refer if removal is difficult; ultrasound guidance or hysteroscopy may be needed. [CoSRH IUC §14.8.1]",
                            "Give return advice for a change in bleeding, pain or suspected expulsion. [CoSRH IUC §14.8.1]"
                        ]
                    }
                ]
            },
            {
                "k": "route",
                "title": "IUC NOT SEEN IN THE CAVITY",
                "lines": [
                    "Request an abdominal and pelvic X-ray (or further imaging per local radiology protocol). [CoSRH IUC Figure 2, §14.8.1]",
                    "{c:Device not seen on further imaging:} expulsion is likely. {c:Device seen on X-ray or outside the cavity on CT:} suspect perforation and refer to gynaecology for assessment and removal. [CoSRH IUC Figure 2, §14.8.1]"
                ],
                "more": [
                    {
                        "h": "Do not stop at ultrasound",
                        "lines": [
                            "An empty uterine cavity on ultrasound does not distinguish expulsion from perforation. Use further imaging before deciding which branch applies. [CoSRH IUC Figure 2]"
                        ]
                    }
                ]
            },
            {
                "k": "final",
                "lines": [
                    "Agree contraception and follow-up once the device is located or expulsion is established. [CoSRH IUC Figure 2, §14.8.1]"
                ]
            }
        ],
        "flags": [
            "Pain after recent insertion: suspect perforation and arrange urgent ultrasound. [CoSRH IUC §14.8.1]"
        ],
        "trap": "{r:Do not instrument the uterus blindly or assume expulsion from ultrasound alone.} [CoSRH IUC Figure 2, §14.8.1]",
        "walk": [
            {
                "q": "Does ultrasound show the IUC correctly sited?",
                "yes": 1,
                "no": 2,
                "sub": "Exclude pregnancy, consider EC and offer alternative contraception first. [CoSRH IUC Figure 2]"
            },
            {
                "end": "Reassure. Leave in place unless removal is due or requested. [CoSRH IUC Figure 2]",
                "tone": "green"
            },
            {
                "q": "If the device is absent from the cavity, does further imaging show it?",
                "yes": 3,
                "no": 4,
                "sub": "Request abdominal and pelvic imaging first. [CoSRH IUC Figure 2]"
            },
            {
                "end": "Suspect perforation and refer to gynaecology. [CoSRH IUC Figure 2]",
                "tone": "red"
            },
            {
                "end": "Expulsion is likely. Review contraception. [CoSRH IUC Figure 2]",
                "tone": "green"
            }
        ],
        "quiz": {
            "q": "IUC threads are not visible and ultrasound shows no device in the cavity. What is next?",
            "opts": [
                "Assume expulsion",
                "Blind thread retrieval",
                "Abdominal and pelvic X-ray or further imaging per local protocol",
                "Repeat speculum examination in one year"
            ],
            "a": 2,
            "why": "The device could be extrauterine. Further imaging separates likely expulsion from suspected perforation. [CoSRH IUC Figure 2]",
            "ref": "CoSRH IUC, amended January 2025"
        },
        "pearls": [
            "Check pregnancy risk and provide alternative contraception. [CoSRH IUC Figure 2]",
            "No intrauterine device on ultrasound: look for an extrauterine device before diagnosing expulsion. [CoSRH IUC Figure 2]"
        ]
    },
    {
        "id": 83,
        "title": "Red-cell alloimmunisation in pregnancy",
        "sub": "Anti-D, anti-c and anti-K: identify fetal risk",
        "cat": "Antenatal",
        "code": "BSH 2025",
        "src": "BSH 2025 • Figures 1 and 2; September 2025 correction (anti-c)",
        "href": "https://onlinelibrary.wiley.com/doi/10.1111/tme.13098",
        "checked": "10 Dec 2026",
        "blocks": [
            {
                "k": "trigger",
                "text": "Clinically significant red-cell antibody on antenatal screening. This pathway focuses on immune anti-D, anti-c and anti-K. [BSH 2025 Figures 1–2]"
            },
            {
                "k": "route",
                "title": "IDENTIFY THE ANTIBODY AND PRIOR HISTORY",
                "lines": [
                    "Screen at booking and {g:28 weeks}; for D-negative patients, take the 28-week sample before routine antenatal anti-D. [BSH 2025 §5.1]",
                    "{r:Previous baby affected by haemolytic disease of the fetus and newborn (HDFN):} refer to fetal medicine as early as possible, ahead of {g:20 weeks}, regardless of antibody concentration or specificity. [BSH 2025 §5.1]"
                ],
                "more": [
                    {
                        "h": "Passive or immune anti-D?",
                        "lines": [
                            "Consult the transfusion laboratory. Review prior samples and dates, doses and routes of anti-D prophylaxis. A serological result alone cannot qualitatively distinguish passive from immune anti-D. [BSH 2025 §6.1.1, Figure 3]"
                        ]
                    }
                ]
            },
            {
                "k": "route",
                "title": "QUANTIFY OR TITRATE AND ASSESS FETAL ANTIGEN STATUS",
                "lines": [
                    "{c:Immune anti-D:} refer at {b:4 IU/mL} or above or with a rising concentration; urgent referral above {b:15 IU/mL}. [BSH 2025 §6.1, Table 1]",
                    "{c:Immune anti-c:} refer at {b:7.5 IU/mL} or above or with a rising concentration; urgent referral above {b:20 IU/mL}. [BSH 2025 §6.2, Table 2]",
                    "{c:Anti-K:} refer when first detected. For an at-risk fetus, a titre of {b:1:4} or greater is the recommended threshold for starting serial MCA Doppler. [BSH 2025 §6.3]"
                ],
                "more": [
                    {
                        "h": "Testing and monitoring",
                        "lines": [
                            "Offer fetal genotyping using maternal cell-free fetal DNA and/or paternal antigen testing as appropriate. If the fetus carries the corresponding antigen or risk cannot be excluded, plan surveillance with fetal medicine. [BSH 2025 §3, Figure 2]",
                            "Typically repeat anti-D, anti-c and anti-K testing every four weeks to {g:28 weeks}, then every two weeks; agree a different plan with the multidisciplinary team once serial Doppler is underway. [BSH 2025 §§6.1–6.3]"
                        ]
                    }
                ]
            },
            {
                "k": "route",
                "title": "SURVEIL THE AT-RISK FETUS AND PLAN BIRTH",
                "lines": [
                    "Use middle cerebral artery peak systolic velocity (MCA-PSV) Doppler under fetal medicine. At {b:1.5 MoM} or above, escalate to tertiary fetal medicine for assessment and possible intrauterine transfusion; if below, continue serial surveillance. [BSH 2025 Figure 2]",
                    "For a fetus at risk, plan delivery no later than {g:37–38 weeks} unless earlier birth is indicated; the fetal therapy team advises after intrauterine transfusion. [BSH 2025 Figure 2, §§6.1–6.3]"
                ],
                "more": [
                    {
                        "h": "At birth",
                        "lines": [
                            "Arrange cord blood haemoglobin, bilirubin and direct antiglobulin test (DAT) and neonatal follow-up for anaemia and jaundice. [BSH 2025 Figures 1–2, §10]"
                        ]
                    }
                ]
            },
            {
                "k": "final",
                "lines": [
                    "Record antibody specificity, fetal antigen risk, surveillance and neonatal testing in the shared plan. [BSH 2025 Figures 1–2]"
                ]
            }
        ],
        "flags": [
            "Prior affected pregnancy warrants early fetal medicine referral regardless of current antibody level. [BSH 2025 §5.1]",
            "Anti-K: refer on first identification. [BSH 2025 §6.3]"
        ],
        "trap": "{r:Do not wait for a high anti-K titre before referral.} Referral on detection and the Doppler threshold are separate decisions. [BSH 2025 §6.3]",
        "walk": [
            {
                "q": "Previous baby affected by HDFN or anti-K detected?",
                "yes": 1,
                "no": 2
            },
            {
                "end": "Refer early to fetal medicine. Titrate anti-K if detected and assess fetal antigen status. [BSH 2025 §§5.1, 6.3]",
                "tone": "amber"
            },
            {
                "q": "Anti-D at least 4 IU/mL, anti-c at least 7.5 IU/mL, or a rising concentration?",
                "yes": 3,
                "no": 4,
                "sub": "First confirm antibody specificity with the transfusion laboratory."
            },
            {
                "end": "Refer to fetal medicine and assess fetal antigen status; urgent referral for anti-D over 15 IU/mL or anti-c over 20 IU/mL. [BSH 2025 Tables 1–2]",
                "tone": "amber"
            },
            {
                "end": "Continue antibody monitoring per BSH and the transfusion laboratory. Review again if the concentration rises. [BSH 2025 §§6.1–6.2]",
                "tone": "green"
            }
        ],
        "quiz": {
            "q": "Anti-K is newly detected on the booking sample. What is the next step?",
            "opts": [
                "Wait for a high titre before referral",
                "Refer to fetal medicine now",
                "Give anti-D to treat anti-K",
                "Repeat at delivery only"
            ],
            "a": 1,
            "why": "BSH recommends fetal medicine referral when anti-K is identified, irrespective of the initial titre. [BSH 2025 §6.3]",
            "ref": "BSH 2025"
        },
        "pearls": [
            "Anti-c and anti-C are distinct; Figure 2 concerns anti-c. [BSH 2025 correction, doi:10.1111/tme.70013]",
            "Fetal antigen status determines whether the fetus is at risk from that antibody. [BSH 2025 Figure 2]"
        ]
    },
    {
        "id": 84,
        "title": "Prevention of recurrent UTI",
        "sub": "Stepwise prophylaxis and when to refer",
        "cat": "Contraception and urogynaecology",
        "code": "NG112",
        "src": "NICE NG112 • December 2024 visual summary",
        "href": "https://www.nice.org.uk/guidance/ng112/resources/visual-summary-pdf-6544163629",
        "checked": "10 Dec 2026",
        "blocks": [
            {
                "k": "trigger",
                "text": "In adults: at least {b:2 UTIs in 6 months} or {b:3 in 12 months}. Treat any current UTI before starting prevention. [NG112 visual summary]"
            },
            {
                "k": "route",
                "title": "DECIDE WHO NEEDS SPECIALIST ADVICE",
                "lines": [
                    "{c:Refer or seek advice:} pregnancy; recurrent upper UTI; recurrent lower UTI with no known cause; suspected cancer; or altered urethral anatomy after gender reassignment surgery. [NG112 1.1.4]",
                    "Men and others with a male genitourinary system, and children and young people, have a separate specialist pathway. [NG112 1.1.4, visual summary]"
                ],
                "more": [
                    {
                        "h": "Starting point",
                        "lines": [
                            "Discuss behavioural and personal hygiene measures and self-care. The main pathway below is for women and others with a female urinary system who are not pregnant. [NG112 1.1, visual summary]"
                        ]
                    }
                ]
            },
            {
                "k": "route",
                "title": "START WITH TARGETED PREVENTION",
                "lines": [
                    "{c:Perimenopause or menopause:} consider vaginal oestrogen if behavioural measures are ineffective or unsuitable; review within 12 months. [NG112 1.2.1–1.2.4]",
                    "{c:Identifiable trigger:} consider a single antibiotic dose with that trigger when other applicable measures are ineffective or unsuitable; review within 6 months. [NG112 1.2.5–1.2.7]"
                ],
                "more": [
                    {
                        "h": "Make prophylaxis fit the person",
                        "lines": [
                            "Use previous cultures, susceptibility, antibiotic exposure, symptom burden and preferences to choose treatment. Do not offer systemic HRT solely to prevent recurrent UTI. [NG112 1.2.4–1.2.7]"
                        ]
                    }
                ]
            },
            {
                "k": "route",
                "title": "METHENAMINE OR DAILY ANTIBIOTICS",
                "lines": [
                    "Consider methenamine hippurate as an alternative to daily antibiotics if the person is not pregnant, any current UTI has been treated and applicable earlier options have not helped enough. [NG112 1.2.8]",
                    "Seek specialist advice before methenamine in pregnancy, recurrent upper UTI or complicated lower UTI. Review within 6 months, then every 12 months. [NG112 1.2.9–1.2.11]",
                    "If applicable options fail, consider a trial of daily antibiotic prophylaxis, investigation for underlying causes and the person’s preferences. Review at least every 6 months. [NG112 1.2.12–1.2.17]"
                ],
                "more": [
                    {
                        "h": "Counselling and follow-up",
                        "lines": [
                            "Avoid OTC urinary alkalinising sachets with methenamine. Seek medical help for acute symptoms. [NG112 1.2.10]",
                            "At antibiotic review, discuss benefit, adverse effects, resistance and whether to continue, change or stop. Ensure rapid access to acute treatment if prophylaxis stops. [NG112 1.2.13, 1.2.17]"
                        ]
                    }
                ]
            },
            {
                "k": "final",
                "lines": [
                    "Use the NICE prescribing table and local susceptibility data for agent choice. [NG112 visual summary, Table 1]"
                ]
            }
        ],
        "flags": [
            "Pregnancy, recurrent upper UTI, unknown cause of recurrent lower UTI, or suspected cancer: seek specialist advice or refer. [NG112 1.1.4]"
        ],
        "trap": "{r:Do not start prevention in place of treating an active UTI.} [NG112 visual summary]",
        "walk": [
            {
                "q": "Is specialist advice or referral indicated?",
                "yes": 1,
                "no": 2,
                "sub": "Check pregnancy, recurrent upper UTI, unknown cause of recurrent lower UTI and suspected cancer. [NG112 1.1.4]"
            },
            {
                "end": "Refer or seek specialist advice; treat any current infection. [NG112 visual summary]",
                "tone": "amber"
            },
            {
                "q": "Have applicable early measures failed to control recurrences?",
                "yes": 3,
                "no": 4,
                "sub": "Behavioural and hygiene measures; vaginal oestrogen when appropriate; trigger-dose antibiotic when appropriate."
            },
            {
                "end": "Consider methenamine after treating any active UTI, or daily antibiotic prophylaxis if appropriate after earlier options. Set a review date. [NG112 1.2.8–1.2.17]",
                "tone": "green"
            },
            {
                "end": "Discuss self-care and use the appropriate early option. Review vaginal oestrogen within 12 months or a trigger-dose antibiotic within 6 months. [NG112 1.2.1–1.2.7]",
                "tone": "green"
            }
        ],
        "quiz": {
            "q": "How often should methenamine hippurate prophylaxis be reviewed?",
            "opts": [
                "Only after a new infection",
                "At 24 months",
                "Within 6 months, then every 12 months",
                "At 2 weeks only"
            ],
            "a": 2,
            "why": "Review within 6 months, then every 12 months or earlier if agreed. [NG112 1.2.11]",
            "ref": "NICE NG112"
        },
        "pearls": [
            "Treat any current UTI before starting prevention. [NG112 visual summary]",
            "Do not use urinary alkalinising sachets with methenamine. [NG112 1.2.10]"
        ]
    }
);
