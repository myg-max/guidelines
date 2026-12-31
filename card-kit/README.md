# MRCOG Tools daily card kit (durable copy)

Two daily Facebook card series for the MRCOG Tools page. This folder is the
durable copy of the build kit, the masters and the index, kept in the guidelines
repo so a wiped sandbox cannot take the queue with it. Publer is the only
publishing route; nothing here publishes anything by itself.

- G60 = "Guideline in 60 seconds": Facebook 06:00 Kuwait daily, and the same
  card rotates as the banner inside My Guidelines (gl-g60.js).
- Arrows card = "كارت الأسهم": Facebook 17:00 Kuwait daily.
- Telegram carries quiz polls only, no cards.

## Rules that must not drift

- Facebook footer on the outgoing image: both, readable, exactly
  `MRCOG Tools by Dr. Mostafa` and `facebook.com/1587736961080629`.
  Facebook-only: do not add it to Telegram or app artwork, and never edit an
  already published post.
- Watermark: four edges only - one small faint grey-plum mark along the top, one
  along the bottom, one in each side margin. Nothing in the middle, nothing over
  text, a table, a chip or the footer. The watermark sits on top of the page
  footer, not instead of it.
- Credit line, same on both series and on every card: `Dr. Mostafa ElGendy - MRCOG`
  (dash, in the navy footer). His branding since 2 Dec 2026. The 18 cards
  published before that change keep the comma form; history stays as published.
- Clinical content only from the cited guideline's own text, with the section
  line on the card. Every number checked against the live guideline before
  publishing; nothing from memory.

## How to rebuild a card

```
pip install pillow            # once
python3 g60_card.py 2026-12-30 app.png fb.png     # G60: app master + Facebook master
python3 arrows_card.py 2026-12-29 out.png         # Arrows card (Facebook master)
```

Both scripts are self-contained: the template geometry, the Facebook footer and
the four-edge watermark are inside them. Fonts: DejaVu Sans (G60, system path)
and Noto Sans / Noto Serif Display (Arrows). Output is 1080x1350.

## G60 index

Card id, date it ran, guideline, topic, file at the repo root.

| id | date | guideline | topic |
| --- | --- | --- | --- |
| g60-001 | 2026-12-12 | RCOG GTG 57 | Reduced fetal movements |
| g60-002 | 2026-12-13 | RCOG GTG 63 | Antepartum haemorrhage |
| g60-003 | 2026-12-14 | NICE NG235 + WHO 2025 | Postpartum haemorrhage |
| g60-004 | 2026-12-17 | NICE NG207 | Induction from 41 weeks |
| g60-005 | 2026-12-18 | NICE NG25 | Antenatal corticosteroids |
| g60-006 | 2026-12-19 | TOG 2026 review | Azoospermia |
| g60-007 | 2026-12-20 | NICE NG257 + TOG 2026 | Unexplained infertility |
| g60-008 | 2026-12-21 | NICE NG192 | Infection prevention at caesarean birth |
| g60-009 | 2026-12-22 | RCOG GTG 69 | Hyperemesis gravidarum |
| g60-010 | 2026-12-23 | NICE NG3 | After gestational diabetes |
| g60-011 | 2026-12-24 | NICE NG133 | Pre-eclampsia: antenatal care |
| g60-012 | 2026-12-25 | NICE NG235 | Prelabour rupture of membranes at term |
| g60-013 | 2026-12-26 | NICE NG126 | Pregnancy of unknown location |
| g60-014 | 2026-12-27 | NICE NG88 | Heavy menstrual bleeding |
| g60-015 | 2026-12-28 | NICE NG229 | Fetal monitoring in labour |
| g60-016 | 2026-12-29 | NICE NG73 | Endometriosis: suspect, scan, refer |
| g60-017 | 2026-12-30 | NICE NG194 (updated June 2026) | Postnatal care: contacts and red flags |
| g60-018 | 2026-12-31 | RCOG GTG 31, 3rd ed (2024, updated 2026) | Fetal growth restriction: SGA is not FGR |

Next card after g60-018 continues the series with a guideline not yet used; pick
one with an accessible, current primary source (NICE recommendation pages or the
RCOG guideline text) and record it here.

## Arrows queue (topics fixed for the batch)

| date | topic | source line |
| --- | --- | --- |
| 2026-12-26 | Gestational diabetes | NICE NG3 |
| 2026-12-27 | Reduced fetal movements | RCOG GTG 57 |
| 2026-12-28 | Suspected P-PROM | NICE NG25 |
| 2026-12-29 | Persistent breech at term | RCOG GTG 20b, 4th edition |
| 2026-12-30 | Heavy menstrual bleeding | NICE NG88 |
| 2026-12-31 | Suspected endometriosis | NICE NG73 |
| 2027-01-01 | Term prelabour rupture of membranes | NICE NG235 |
| 2027-01-02 | Identifying menopause | NICE NG23 |
| 2027-01-03 | Suspected preterm labour | NICE NG25 |
| 2027-01-04 | Placenta accreta spectrum | NICE NG192 |

Full verified text for 26-29 Dec is in `arrows_card.py` (ARROWS_DATA). The rest
of the queue's text lives with the production agent; add each card to
ARROWS_DATA as it is built.

## Masters in this folder

| file | what it is | sha256 |
| --- | --- | --- |
| masters/2026-12-29-Breech-at-Term-Arrows-FB.png | Arrows, 29 Dec, Facebook master | 8d2dd15cee6fbb6c8e40587ca2a211da93b9cf76f830e979915f2993ad315121 |
| masters/g60-017-postnatal-care-ng194-fb.png | G60 017, Facebook master | c4a1a7da166373ddf64b91e09261bf8c50e821b15105eec40841b2bde9120875 |
| masters/g60-017-postnatal-care-ng194.png | G60 017, app/Telegram master | a833971437039537eb9a06db1148114645710db29ef407e7a439cb14967a6639 |
| masters/g60-018-fetal-growth-restriction-gtg31-fb.png | G60 018, Facebook master | 0591cdb51284bd08f3f439b6f1f3d4ba3d5e79469a38d991aa7be3ad8d3f2f08 |
| masters/g60-018-fetal-growth-restriction-gtg31.png | G60 018, app/Telegram master | 36bdd1dc9f4d2591d43f8968ce0403ad8363158423ae1111d8086ba2b7a6b628 |

The app masters are also placed at the repo root as `g60-017-postnatal-care-ng194.png`
and `g60-018-fetal-growth-restriction-gtg31.png`, and gl-g60.js carries their R
entries plus the D entries for 30 and 31 December.
